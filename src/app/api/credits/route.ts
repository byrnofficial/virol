import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user's credit balance
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('credits, monthly_credits, subscription_tier')
      .eq('id', user.id)
      .single()

    if (userError) {
      // If user doesn't exist in the table, create them with default credits
      if (userError.code === 'PGRST116') {
        const { data: newUser, error: createError } = await supabase
          .from('users')
          .insert({
            id: user.id,
            email: user.email,
            credits: 0,
            monthly_credits: 50, // Default free credits
            subscription_tier: null,
            created_at: new Date().toISOString()
          })
          .select('credits, monthly_credits, subscription_tier')
          .single()

        if (createError) {
          return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
        }

        return NextResponse.json({
          credits: newUser?.credits || 0,
          monthly_credits: newUser?.monthly_credits || 50,
          subscription_tier: newUser?.subscription_tier || null
        })
      }

      return NextResponse.json({ error: 'Failed to fetch credits' }, { status: 500 })
    }

    return NextResponse.json({
      credits: userData?.credits || 0,
      monthly_credits: userData?.monthly_credits || 0,
      subscription_tier: userData?.subscription_tier || null
    })
  } catch (error) {
    console.error('Credits API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
