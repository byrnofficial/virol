/**
 * Moonshot AI API Integration
 * Used for content generation and text processing
 */

const MOONSHOT_API_KEY = process.env.MOONSHOT_API_KEY
const MOONSHOT_API_URL = 'https://api.moonshot.cn/v1'

export interface MoonshotMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface MoonshotResponse {
  id: string
  object: string
  created: number
  model: string
  choices: {
    index: number
    message: {
      role: string
      content: string
    }
    finish_reason: string
  }[]
  usage: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

export async function generateContent(
  messages: MoonshotMessage[],
  model: string = 'moonshot-v1-8k'
): Promise<string> {
  if (!MOONSHOT_API_KEY) {
    throw new Error('MOONSHOT_API_KEY is not configured')
  }

  try {
    const response = await fetch(`${MOONSHOT_API_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MOONSHOT_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        max_tokens: 2000,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Moonshot API error: ${error}`)
    }

    const data: MoonshotResponse = await response.json()
    return data.choices[0]?.message?.content || ''
  } catch (error) {
    console.error('Moonshot API error:', error)
    throw error
  }
}

export async function generateVideoScript(topic: string, duration: number = 60): Promise<string> {
  const messages: MoonshotMessage[] = [
    {
      role: 'system',
      content: 'You are a professional video script writer. Create engaging, viral-worthy short video scripts optimized for social media. Include hooks, transitions, and call-to-actions.'
    },
    {
      role: 'user',
      content: `Write a ${duration}-second viral video script about: ${topic}. Format with clear sections: HOOK, BODY, and CTA. Make it attention-grabbing and shareable.`
    }
  ]

  return generateContent(messages)
}

export async function generateXThread(topic: string, posts: number = 5): Promise<string[]> {
  const messages: MoonshotMessage[] = [
    {
      role: 'system',
      content: 'You are a social media expert specializing in X/Twitter threads. Create engaging, viral-worthy thread content with proper formatting.'
    },
    {
      role: 'user',
      content: `Write a ${posts}-post Twitter/X thread about: ${topic}. Make each post under 280 characters. Include a strong hook in the first post and a clear CTA in the last post. Separate posts with [POST] delimiter.`
    }
  ]

  const content = await generateContent(messages)
  return content.split('[POST]').map(post => post.trim()).filter(Boolean)
}

export async function generateThumbnailTitle(videoTopic: string): Promise<string> {
  const messages: MoonshotMessage[] = [
    {
      role: 'system',
      content: 'You are a YouTube thumbnail title expert. Create click-worthy, curiosity-gap titles that drive clicks.'
    },
    {
      role: 'user',
      content: `Generate 5 thumbnail title options for a video about: ${videoTopic}. Make them punchy, intriguing, and under 60 characters. Number them 1-5.`
    }
  ]

  return generateContent(messages)
}
