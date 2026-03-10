import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    'X-Title': 'VIROL AI Platform',
  },
})

export async function POST(request: NextRequest) {
  try {
    const { businessInput, frequency, postCount } = await request.json()

    if (!businessInput || !frequency || !postCount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const prompt = `Create ${postCount} engaging Twitter/X posts for a business. 

Business/Idea Description: ${businessInput}

Posting Frequency: ${frequency} (${postCount} posts)

Requirements:
- Each post should be 1-2 sentences max (under 280 characters total including hashtags)
- Make them engaging, shareable, and valuable
- Include relevant hashtags (2-3 per post)
- Mix of educational, entertaining, and promotional content
- Use a conversational, authentic tone
- Include hooks that encourage engagement

Return ONLY a JSON array in this exact format:
[
  {
    "content": "The post text without hashtags",
    "hashtags": ["hashtag1", "hashtag2", "hashtag3"]
  }
]`

    const completion = await openai.chat.completions.create({
      model: 'anthropic/claude-3.5-sonnet',
      messages: [
        {
          role: 'system',
          content: 'You are an expert social media content strategist specializing in Twitter/X content. You create engaging, viral-worthy posts that drive engagement and build communities.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000,
    })

    const content = completion.choices[0]?.message?.content
    
    if (!content) {
      return NextResponse.json(
        { error: 'No content generated' },
        { status: 500 }
      )
    }

    // Extract JSON from the response
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      return NextResponse.json(
        { error: 'Failed to parse generated content' },
        { status: 500 }
      )
    }

    const posts = JSON.parse(jsonMatch[0])

    return NextResponse.json({ posts })
  } catch (error: any) {
    console.error('Content generation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate content' },
      { status: 500 }
    )
  }
}
