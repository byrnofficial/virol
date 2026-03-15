import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { saveVideoFromUrl, saveVideo } from '@/lib/storage/local'
import { 
  generateVideo,
  generateStoryboardImages,
  type VideoModel
} from '@/lib/replicate'

interface StoryboardScene {
  index: number
  prompt: string
  description: string
  duration: number
  imageUrl?: string
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { 
      prompt, 
      duration = 30, 
      style = 'zack-d-classic',
      videoModel = 'seedance-lite',
      storyboard,
      voiceoverScript,
      voiceoverVoice = 'Adam',
      uploadedImages = [],
      useUploadedImages = false,
      generateStoryboard = false
    } = body

    if (!prompt?.trim()) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    // Calculate credits
    const targetDuration = Math.min(duration, 300)
    let requiredCredits = Math.max(50, Math.round((targetDuration / 30) * 100))
    if (voiceoverScript) requiredCredits += 20
    if (generateStoryboard) requiredCredits += 30

    // Check and deduct credits
    const { data: userData } = await supabase
      .from('users')
      .select('credits, monthly_credits')
      .eq('id', user.id)
      .single()

    if (!userData) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const totalCredits = (userData.credits || 0) + (userData.monthly_credits || 0)
    if (totalCredits < requiredCredits) {
      return NextResponse.json({ 
        error: `Insufficient credits. Need ${requiredCredits}, have ${totalCredits}` 
      }, { status: 402 })
    }

    // Deduct credits
    let newMonthlyCredits = userData.monthly_credits || 0
    let newCredits = userData.credits || 0
    let remaining = requiredCredits

    if (newMonthlyCredits >= remaining) {
      newMonthlyCredits -= remaining
    } else {
      remaining -= newMonthlyCredits
      newMonthlyCredits = 0
      newCredits -= remaining
    }

    await supabase
      .from('users')
      .update({
        credits: Math.max(0, newCredits),
        monthly_credits: Math.max(0, newMonthlyCredits),
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)

    // Create project
    const projectId = `job-${Date.now()}`
    await supabase
      .from('video_jobs')
      .insert({
        id: projectId,
        user_id: user.id,
        prompt: prompt.slice(0, 500),
        status: 'processing',
        progress: 0,
        status_text: 'Initializing...',
        model: videoModel,
        script: { 
          prompt, 
          duration: targetDuration, 
          style, 
          videoModel,
          storyboard,
          voiceoverScript,
          voiceoverVoice,
          uploadedImages
        },
        credits_used: requiredCredits,
        target_duration: targetDuration,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })

    // Start generation process (don't await - run in background)
    generateVideoWorkflow({
      projectId,
      userId: user.id,
      prompt,
      duration: targetDuration,
      style,
      videoModel: videoModel as VideoModel,
      storyboard,
      voiceoverScript,
      voiceoverVoice,
      uploadedImages,
      useUploadedImages,
      generateStoryboard,
      supabase
    }).catch(async (error: Error) => {
      console.error('Background generation error:', error)
      // Update job with error
      try {
        await supabase
          .from('video_jobs')
          .update({
            status: 'failed',
            error: error.message || 'Generation failed',
            updated_at: new Date().toISOString()
          })
          .eq('id', projectId)
        console.log('Error status updated')
      } catch (e) {
        console.error('Failed to update error status:', e)
      }
    })

    return NextResponse.json({ 
      success: true, 
      projectId,
      status: 'processing',
      message: `Video generation started with ${videoModel}`,
      creditsUsed: requiredCredits,
      remainingCredits: newCredits + newMonthlyCredits
    })

  } catch (error) {
    console.error('Generate short v2 error:', error)
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : 'Internal server error' 
    }, { status: 500 })
  }
}

interface WorkflowParams {
  projectId: string
  userId: string
  prompt: string
  duration: number
  style: string
  videoModel: VideoModel
  storyboard?: StoryboardScene[]
  voiceoverScript?: string
  voiceoverVoice?: string
  uploadedImages: string[]
  useUploadedImages: boolean
  generateStoryboard: boolean
  supabase: any
}

async function generateVideoWorkflow(params: WorkflowParams) {
  const {
    projectId, userId, prompt, duration, style, videoModel,
    storyboard: storyboardData, voiceoverScript, voiceoverVoice,
    uploadedImages, useUploadedImages, generateStoryboard, supabase
  } = params

  // Track active intervals for cleanup
  let progressInterval: ReturnType<typeof setInterval> | null = null
  
  // Helper to start incremental progress updates
  function startProgressUpdates(
    startProgress: number,
    endProgress: number,
    durationMs: number,
    messages: string[]
  ) {
    if (progressInterval) clearInterval(progressInterval)
    const startTime = Date.now()
    const totalSteps = messages.length
    let currentStep = 0
    
    progressInterval = setInterval(async () => {
      const elapsed = Date.now() - startTime
      const pctComplete = Math.min(elapsed / durationMs, 1)
      const currentProgress = Math.round(startProgress + (endProgress - startProgress) * pctComplete)
      
      // Pick message based on progress
      const msgIndex = Math.min(Math.floor(pctComplete * totalSteps), totalSteps - 1)
      if (msgIndex !== currentStep) {
        currentStep = msgIndex
        await updateStatus(projectId, messages[msgIndex], currentProgress, supabase)
      }
    }, 2000) // Update every 2 seconds
    
    return progressInterval
  }
  
  function stopProgressUpdates() {
    if (progressInterval) {
      clearInterval(progressInterval)
      progressInterval = null
    }
  }

  try {
    let localImages: string[] = []
    
    // Step 1: Generate storyboard images if needed
    if (generateStoryboard && !useUploadedImages) {
      await updateStatus(projectId, 'Creating storyboard scenes...', 5, supabase)
      
      const scenes = storyboardData || generateScenes(prompt, duration)
      const numScenes = scenes.length
      
      // Generate images one by one with progress updates
      for (let i = 0; i < numScenes; i++) {
        const progress = 5 + Math.round((i / numScenes) * 20)
        await updateStatus(projectId, `Generating scene ${i + 1} of ${numScenes}...`, progress, supabase)
        
        const scene = scenes[i]
        const enhancedPrompt = `${scene.prompt}. ${getStyleEnhancement(style)}`
        
        try {
          const { generateImage } = await import('@/lib/replicate')
          const result = await generateImage(enhancedPrompt, {
            imageInput: uploadedImages.length > 0 ? uploadedImages : undefined
          })
          
          // Save image locally
          const localFile = await saveVideoFromUrl(
            userId,
            projectId,
            result.url,
            `scene-${i + 1}.png`
          )
          localImages.push(localFile.url)
        } catch (error: any) {
          console.error(`Scene ${i + 1} generation failed:`, error)
          // Continue with other scenes even if one fails
          if (i === 0) {
            throw new Error(`Storyboard generation failed: ${error.message}`)
          }
        }
      }
      
      await supabase
        .from('video_jobs')
        .update({ metadata: { storyboardImages: localImages } })
        .eq('id', projectId)
    }

    // Step 2: Generate voiceover if script provided
    if (voiceoverScript) {
      await updateStatus(projectId, 'Generating voiceover...', 30, supabase)
      try {
        await generateVoiceover(userId, projectId, voiceoverScript, voiceoverVoice)
      } catch (error: any) {
        console.error('Voiceover generation failed:', error)
        // Continue without voiceover
      }
    }

    // Step 3: Generate video with incremental progress updates
    // Estimated time: 30-90 seconds for Seedance Lite
    const generationMessages = [
      `Initializing ${videoModel} AI model...`,
      'AI is analyzing your storyboard scenes...',
      'Generating video frames (this may take 30-60 seconds)...',
      'AI is rendering motion between frames...',
      'Finalizing video sequence...',
      'Waiting for AI to complete...'
    ]
    
    startProgressUpdates(40, 75, 90000, generationMessages)
    
    const enhancedPrompt = `${prompt}. ${getStyleEnhancement(style)}`
    
    let videoResult: { url: string; output: any }
    try {
      videoResult = await generateVideo(videoModel, enhancedPrompt, {
        duration,
        aspectRatio: '9:16',
        imageInput: localImages.length > 0 ? localImages : uploadedImages
      })
    } catch (error: any) {
      stopProgressUpdates()
      console.error('Video generation failed:', error)
      await updateStatus(projectId, `Error: ${error.message}`, 0, supabase)
      throw error
    }
    
    stopProgressUpdates()

    // Step 4: Download video with granular progress
    const downloadMessages = [
      'Connecting to AI video server...',
      'Starting download...',
      'Downloading video (1/3)...',
      'Downloading video (2/3)...',
      'Downloading video (3/3)...',
      'Finalizing download...'
    ]
    
    startProgressUpdates(76, 95, 60000, downloadMessages)
    
    let localVideo
    try {
      // Add timeout for video download (5 minutes)
      const downloadPromise = saveVideoFromUrl(
        userId,
        projectId,
        videoResult.url,
        `video-${duration}s.mp4`
      )
      
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Video download timeout')), 5 * 60 * 1000)
      })
      
      localVideo = await Promise.race([downloadPromise, timeoutPromise]) as any
      
      stopProgressUpdates()
      
      if (!localVideo || !localVideo.url) {
        throw new Error('Failed to save video - no URL returned')
      }
      
      // Step 5: Finalizing
      await updateStatus(projectId, 'Processing and saving video...', 98, supabase)
      
    } catch (error: any) {
      stopProgressUpdates()
      console.error('Video save failed:', error)
      await updateStatus(projectId, `Error saving video: ${error.message}`, 80, supabase)
      throw new Error(`Failed to save video: ${error.message}`)
    }

    // Complete
    await supabase
      .from('video_jobs')
      .update({
        status: 'completed',
        url: localVideo.url,
        local_path: localVideo.path,
        file_size: localVideo.size,
        progress: 100,
        status_text: '✅ Complete! Your video is ready.',
        updated_at: new Date().toISOString()
      })
      .eq('id', projectId)

  } catch (error: any) {
    stopProgressUpdates()
    console.error('Video workflow error:', error)
    await supabase
      .from('video_jobs')
      .update({
        status: 'failed',
        error: error.message || 'Generation failed',
        status_text: `Error: ${error.message || 'Generation failed'}`,
        updated_at: new Date().toISOString()
      })
      .eq('id', projectId)
    throw error
  }
}

async function generateVoiceover(
  userId: string,
  projectId: string,
  script: string,
  voice: string = 'Adam'
): Promise<string> {
  const apiKey = process.env.ELEVEN_LABS_API_KEY
  if (!apiKey) throw new Error('ELEVEN_LABS_API_KEY not configured')

  const voiceIds: Record<string, string> = {
    'Adam': 'pNInz6obpgDQGcFmaJgB',
    'Antoni': 'ErXwobaYiN019PkySvjV',
    'Bella': 'EXAVITQu4vr4xnSDxMaL',
    'Domi': 'AZnzlk1XvdvUeBnXmlld',
    'Elli': 'MF3mGyEYCl7XYWbV9V6O',
    'Josh': 'TxGEqnHWrfWFTfGW9XjX',
    'Rachel': '21m00Tcm4TlvDq8ikWAM',
    'Sam': 'yoZ06aMxZJJ28mfd3POQ'
  }

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceIds[voice] || voiceIds['Adam']}`,
    {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': apiKey
      },
      body: JSON.stringify({
        text: script,
        model_id: 'eleven_monolingual_v1',
        voice_settings: { stability: 0.5, similarity_boost: 0.5 }
      })
    }
  )

  if (!response.ok) throw new Error(`Eleven Labs error: ${response.status}`)

  const audioBuffer = await response.arrayBuffer()
  const localFile = await saveVideo(userId, projectId, `voiceover-${voice}.mp3`, Buffer.from(audioBuffer))
  
  return localFile.url
}

async function updateStatus(projectId: string, status: string, progress: number, supabase: any) {
  try {
    await supabase
      .from('video_jobs')
      .update({ 
        status_text: status,
        progress: progress,
        updated_at: new Date().toISOString()
      })
      .eq('id', projectId)
    console.log(`[${projectId}] ${progress}% - ${status}`)
  } catch (error) {
    console.error('Failed to update status:', error)
  }
}

function generateScenes(prompt: string, duration: number) {
  const numScenes = Math.max(3, Math.min(6, Math.floor(duration / 10)))
  return Array.from({ length: numScenes }, (_, i) => ({
    index: i,
    prompt: `${prompt} - Scene ${i + 1}/${numScenes}`,
    description: `Scene ${i + 1}`,
    duration: duration / numScenes
  }))
}

function getStyleEnhancement(style: string): string {
  const enhancements: Record<string, string> = {
    'zack-d-classic': 'Zack D Films style: Fast cuts 1-2s, dark mysterious, dramatic lighting, tension building',
    'zack-d-horror': 'Zack D Films horror: Creepy atmosphere, sudden cuts, low-key lighting, disturbing reveal',
    'zack-d-action': 'Zack D Films action: Rapid cuts <1s, high energy, intense pacing, explosive conclusion',
    'zack-d-mystery': 'Zack D Films mystery: Intriguing suspense, moody lighting, mind-blowing reveal',
    'cinematic': 'Cinematic: Professional composition, smooth transitions, high production value',
    'viral': 'Viral: Immediate hook, fast cuts, bright colors, mobile optimized'
  }
  return enhancements[style] || enhancements['zack-d-classic']
}