/**
 * Kie.ai API Integration
 * Used for AI video generation
 */

const KIE_AI_API_KEY = process.env.KIE_AI_API_KEY
const KIE_AI_API_URL = 'https://api.kie.ai/v1'

export type KieAIModel = 'nano-banana' | 'sora' | 'seedance'

export interface VideoGenerationRequest {
  prompt: string
  model?: KieAIModel
  duration?: number
  width?: number
  height?: number
  negative_prompt?: string
}

export interface VideoGenerationResponse {
  id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  video_url?: string
  thumbnail_url?: string
  progress?: number
  error?: string
}

export async function generateVideo(
  request: VideoGenerationRequest
): Promise<VideoGenerationResponse> {
  if (!KIE_AI_API_KEY) {
    throw new Error('KIE_AI_API_KEY is not configured')
  }

  try {
    const response = await fetch(`${KIE_AI_API_URL}/videos/generations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${KIE_AI_API_KEY}`,
      },
      body: JSON.stringify({
        prompt: request.prompt,
        model: request.model || 'nano-banana',
        duration: request.duration || 5,
        width: request.width || 1080,
        height: request.height || 1920,
        negative_prompt: request.negative_prompt || '',
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Kie.ai API error: ${error}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Kie.ai API error:', error)
    throw error
  }
}

export async function getVideoStatus(videoId: string): Promise<VideoGenerationResponse> {
  if (!KIE_AI_API_KEY) {
    throw new Error('KIE_AI_API_KEY is not configured')
  }

  try {
    const response = await fetch(`${KIE_AI_API_URL}/videos/generations/${videoId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${KIE_AI_API_KEY}`,
      },
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Kie.ai API error: ${error}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Kie.ai API error:', error)
    throw error
  }
}

export async function generateViralShort(
  topic: string,
  model: KieAIModel = 'nano-banana'
): Promise<VideoGenerationResponse> {
  const prompt = `Create a viral short video about ${topic}. High energy, engaging, optimized for social media. Vertical format 9:16. Eye-catching visuals with smooth transitions.`
  
  return generateVideo({
    prompt,
    model,
    duration: 5,
    width: 1080,
    height: 1920,
    negative_prompt: 'blurry, low quality, text, watermark, logo',
  })
}

export const KIE_AI_MODELS: { id: KieAIModel; name: string; description: string }[] = [
  {
    id: 'nano-banana',
    name: 'Nano Banana',
    description: 'Fast, efficient model for quick video generation',
  },
  {
    id: 'sora',
    name: 'Sora',
    description: 'High-quality video generation with realistic motion',
  },
  {
    id: 'seedance',
    name: 'Seedance',
    description: 'Specialized for dance and movement videos',
  },
]
