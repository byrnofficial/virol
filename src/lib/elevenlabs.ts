/**
 * Eleven Labs API Integration
 * Used for text-to-speech generation
 */

const ELEVEN_LABS_API_KEY = process.env.ELEVEN_LABS_API_KEY
const ELEVEN_LABS_API_URL = 'https://api.elevenlabs.io/v1'

export interface Voice {
  voice_id: string
  name: string
  preview_url: string
  category: string
  labels: Record<string, string>
  description?: string
}

export interface TTSRequest {
  text: string
  voiceId: string
  model?: string
  stability?: number
  similarityBoost?: number
}

export async function getVoices(): Promise<Voice[]> {
  if (!ELEVEN_LABS_API_KEY) {
    throw new Error('ELEVEN_LABS_API_KEY is not configured')
  }

  try {
    const response = await fetch(`${ELEVEN_LABS_API_URL}/voices`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'xi-api-key': ELEVEN_LABS_API_KEY,
      },
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Eleven Labs API error: ${error}`)
    }

    const data = await response.json()
    return data.voices || []
  } catch (error) {
    console.error('Eleven Labs API error:', error)
    throw error
  }
}

export async function generateTTS(request: TTSRequest): Promise<Buffer> {
  if (!ELEVEN_LABS_API_KEY) {
    throw new Error('ELEVEN_LABS_API_KEY is not configured')
  }

  try {
    const response = await fetch(
      `${ELEVEN_LABS_API_URL}/text-to-speech/${request.voiceId}`,
      {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': ELEVEN_LABS_API_KEY,
        },
        body: JSON.stringify({
          text: request.text,
          model_id: request.model || 'eleven_monolingual_v1',
          voice_settings: {
            stability: request.stability ?? 0.5,
            similarity_boost: request.similarityBoost ?? 0.75,
          },
        }),
      }
    )

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Eleven Labs API error: ${error}`)
    }

    const arrayBuffer = await response.arrayBuffer()
    return Buffer.from(arrayBuffer)
  } catch (error) {
    console.error('Eleven Labs API error:', error)
    throw error
  }
}

export async function generateVoiceover(
  text: string,
  voiceId: string = '21m00Tcm4TlvDq8ikWAM' // Default voice
): Promise<Buffer> {
  return generateTTS({
    text,
    voiceId,
    stability: 0.5,
    similarityBoost: 0.75,
  })
}

// Predefined popular voices
export const POPULAR_VOICES: Partial<Voice>[] = [
  {
    voice_id: '21m00Tcm4TlvDq8ikWAM',
    name: 'Rachel',
    category: 'premade',
    description: 'Calm and professional female voice',
  },
  {
    voice_id: 'AZnzlk1XvdvUeBnXmlld',
    name: 'Domi',
    category: 'premade',
    description: 'Strong and energetic female voice',
  },
  {
    voice_id: 'EXAVITQu4vr4xnSDxMaL',
    name: 'Bella',
    category: 'premade',
    description: 'Soft and gentle female voice',
  },
  {
    voice_id: 'ErXwobaYiN019PkySvjV',
    name: 'Antoni',
    category: 'premade',
    description: 'Warm and engaging male voice',
  },
  {
    voice_id: 'MF3mGyEYCl7XYWbV9V6O',
    name: 'Elli',
    category: 'premade',
    description: 'Friendly and approachable female voice',
  },
  {
    voice_id: 'TxGEqnHWrfWFTfGW9XjX',
    name: 'Josh',
    category: 'premade',
    description: 'Young and dynamic male voice',
  },
]
