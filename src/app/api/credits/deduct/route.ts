import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { sendCreditAlertEmail } from '@/lib/email'

const LOW_CREDIT_THRESHOLD = 20

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { amount, feature } = body

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid credit amount' }, { status: 400 })
    }

    // Get current balance
    const { data: userData, error: fetchError } = await supabase
      .from('users')
      .select('credits, monthly_credits, email, low_credit_alert_sent')
      .eq('id', user.id)
      .single()

    if (fetchError) {
      return NextResponse.json({ error: 'Failed to fetch balance' }, { status: 500 })
    }

    const totalCredits = (userData?.credits || 0) + (userData?.monthly_credits || 0)

    if (totalCredits < amount) {
      return NextResponse.json({ error: 'Insufficient credits' }, { status: 402 })
    }

    // Deduct credits - use monthly first, then regular
    let remaining = amount
    let newMonthlyCredits = userData?.monthly_credits || 0
    let newCredits = userData?.credits || 0

    if (newMonthlyCredits >= amount) {
      newMonthlyCredits -= amount
      remaining = 0
    } else {
      remaining -= newMonthlyCredits
      newMonthlyCredits = 0
      newCredits -= remaining
    }

    // Update balance
    const { error: updateError } = await supabase
      .from('users')
      .update({
        credits: newCredits,
        monthly_credits: newMonthlyCredits,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)

    if (updateError) {
      return NextResponse.json({ error: 'Failed to update credits' }, { status: 500 })
    }

    // Log credit usage
    await supabase.from('credit_transactions').insert({
      user_id: user.id,
      amount: -amount,
      feature,
      created_at: new Date().toISOString()
    })

    // Check if low on credits and send email alert
    const newTotal = newCredits + newMonthlyCredits
    if (newTotal <= LOW_CREDIT_THRESHOLD && !userData?.low_credit_alert_sent) {
      await sendCreditAlertEmail(userData?.email || user.email!, newTotal)
      await supabase
        .from('users')
        .update({ low_credit_alert_sent: true })
        .eq('id', user.id)
    }

    // Reset alert flag if credits are topped up above threshold
    if (newTotal > LOW_CREDIT_THRESHOLD && userData?.low_credit_alert_sent) {
      await supabase
        .from('users')
        .update({ low_credit_alert_sent: false })
        .eq('id', user.id)
    }

    return NextResponse.json({
      success: true,
      balance: {
        credits: newCredits,
        monthly_credits: newMonthlyCredits
      },
      deducted: amount
    })
  } catch (error) {
    console.error('Deduct credits error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
