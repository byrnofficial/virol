import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

function generatePasscode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let result = 'BETA-'
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Check if email already exists
    const { data: existing } = await supabase
      .from('waitlist')
      .select('email, passcode')
      .eq('email', email)
      .single()

    if (existing) {
      return NextResponse.json(
        { 
          message: 'Already registered!',
          passcode: existing.passcode,
          existing: true
        },
        { status: 200 }
      )
    }

    // Generate unique passcode
    const passcode = generatePasscode()

    // Insert new waitlist entry
    const { error } = await supabase
      .from('waitlist')
      .insert([
        {
          email,
          passcode,
          status: 'pending',
          created_at: new Date().toISOString(),
        }
      ])

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to join waitlist' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { 
        message: 'Welcome to the club!',
        passcode,
        existing: false
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Waitlist signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}