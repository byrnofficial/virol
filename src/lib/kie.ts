// Kie.ai API Integration for AI Video Generation
// API Docs: https://kie.ai/docs

const KIE_API_KEY = process.env.KIE_API_KEY || '024ca411c1f31c8979d67b6e245c80e4'
const KIE_BASE_URL = 'https://api.kie.ai/v1'

interface KieVideoGenerationParams {
  prompt: string
  imageUrl?: string
  duration?: number // in seconds
  aspectRatio?: '9:16' | '16:9' | '1:1'
  style?: string
}

interface KieVideoResponse {
  id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  url?: string
  thumbnailUrl?: string
  error?: string
}

export async function generateVideo(params: KieVideoGenerationParams): Promise<KieVideoResponse> {
  try {
    const response = await fetch(`${KIE_BASE_URL}/video/generate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${KIE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: params.prompt,
        image_url: params.imageUrl,
        duration: params.duration || 15,
        aspect_ratio: params.aspectRatio || '9:16',
        style: params.style || 'cinematic',
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to generate video')
    }

    return await response.json()
  } catch (error) {
    console.error('Kie.ai video generation error:', error)
    throw error
  }
}

export async function checkVideoStatus(videoId: string): Promise<KieVideoResponse> {
  try {
    const response = await fetch(`${KIE_BASE_URL}/video/status/${videoId}`, {
      headers: {
        'Authorization': `Bearer ${KIE_API_KEY}`,
      },
    })

    if (!response.ok) {
      throw new Error('Failed to check video status')
    }

    return await response.json()
  } catch (error) {
    console.error('Kie.ai status check error:', error)
    throw error
  }
}

export async function generateVoiceover(text: string, voice?: string): Promise<string> {
  try {
    const response = await fetch(`${KIE_BASE_URL}/audio/tts`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${KIE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        voice: voice || 'natural',
        speed: 1.0,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to generate voiceover')
    }

    const data = await response.json()
    return data.url
  } catch (error) {
    console.error('Kie.ai voiceover error:', error)
    throw error
  }
}

// Credit cost for Kie.ai generations
export const KIE_CREDIT_COSTS = {
  videoGeneration: 30,
  voiceover: 5,
}
