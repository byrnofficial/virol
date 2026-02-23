import OpenAI from 'openai'

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    'X-Title': 'NEXUS AI Platform',
  },
})

export async function generateText(prompt: string, model: string = 'openai/gpt-4o-mini') {
  try {
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: 'system',
          content: 'You are NEXUS AI, a powerful marketing automation platform. Provide concise, actionable responses.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    return completion.choices[0]?.message?.content || ''
  } catch (error) {
    console.error('OpenRouter API error:', error)
    throw error
  }
}

export async function generateAudio(text: string, voice: string = 'alloy') {
  try {
    const response = await openai.audio.speech.create({
      model: 'tts-1',
      voice: voice as 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer',
      input: text,
    })

    const buffer = Buffer.from(await response.arrayBuffer())
    return buffer
  } catch (error) {
    console.error('Audio generation error:', error)
    throw error
  }
}

export async function generateVideoScript(topic: string, duration: number = 60) {
  const prompt = `Create a ${duration}-second video script about: ${topic}
  
Format as JSON with:
- title: string
- scenes: array of {timestamp, visual_description, narration, b_roll_suggestions}
- total_duration: number
- key_hooks: array of strings
- call_to_action: string`

  try {
    const response = await generateText(prompt)
    return JSON.parse(response)
  } catch (error) {
    console.error('Script generation error:', error)
    throw error
  }
}

export async function analyzeContentSEO(content: string, keywords: string[]) {
  const prompt = `Analyze this content for SEO optimization:

Content: ${content}
Target Keywords: ${keywords.join(', ')}

Provide JSON response with:
- keyword_density: object with scores
- readability_score: number (0-100)
- suggestions: array of improvements
- competitor_gaps: array of opportunities
- optimized_title: string
- meta_description: string`

  try {
    const response = await generateText(prompt)
    return JSON.parse(response)
  } catch (error) {
    console.error('SEO analysis error:', error)
    throw error
  }
}

export async function generateSocialPost(platform: string, topic: string, tone: string = 'professional') {
  const prompt = `Create a ${platform} post about: ${topic}
Tone: ${tone}

Include:
- Main content (optimized for ${platform})
- Hashtag suggestions
- Best posting time
- Engagement prediction (1-10)`

  return generateText(prompt)
}

export async function generateAdCopy(product: string, audience: string, platform: string) {
  const prompt = `Create high-converting ad copy for:
Product: ${product}
Target Audience: ${audience}
Platform: ${platform}

Provide JSON with:
- headlines: array of 5 options
- primary_text: string
- call_to_action: string
- a_b_variants: array of 3 variations
- predicted_ctr: number`

  try {
    const response = await generateText(prompt)
    return JSON.parse(response)
  } catch (error) {
    console.error('Ad copy generation error:', error)
    throw error
  }
}

export async function researchMarket(query: string) {
  const prompt = `Conduct market research on: ${query}

Provide comprehensive analysis as JSON:
- market_size: string
- key_trends: array
- competitors: array of {name, strengths, weaknesses}
- opportunities: array
- risks: array
- recommendations: array`

  try {
    const response = await generateText(prompt, 'openai/gpt-4o')
    return JSON.parse(response)
  } catch (error) {
    console.error('Market research error:', error)
    throw error
  }
}

export async function generateEmailCampaign(goal: string, audience: string, sequenceLength: number = 3) {
  const prompt = `Create a ${sequenceLength}-email campaign:
Goal: ${goal}
Target Audience: ${audience}

Provide JSON with:
- sequence: array of {subject, body, send_delay, personalization_tips}
- overall_strategy: string
- a_b_test_suggestions: array
- expected_open_rate: number
- expected_conversion_rate: number`

  try {
    const response = await generateText(prompt)
    return JSON.parse(response)
  } catch (error) {
    console.error('Email campaign error:', error)
    throw error
  }
}

export default openai