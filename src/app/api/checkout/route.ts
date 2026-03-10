import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createCheckoutSession, createCreditPurchaseCheckout, polar } from '@/lib/polar'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const body = await request.json()
    
    // Support both old format (type, productId, packageId) and new format (priceId, mode)
    const { type, productId, packageId, priceId, mode } = body
    
    let checkout
    
    // Handle new format from settings page (priceId, mode)
    if (priceId && mode) {
      const isSubscription = mode === 'subscription'
      
      if (isSubscription) {
        // Extract product ID from price ID (e.g., "price_starter" -> "starter")
        const productIdFromPrice = priceId.replace('price_', '')
        checkout = await createCheckoutSession(priceId, user.id, user.email!)
      } else {
        // For one-time credit purchases
        const packageIdFromPrice = priceId.replace('price_', '').replace('credits_', '')
        checkout = await createCreditPurchaseCheckout(user.id, user.email!, packageIdFromPrice)
      }
    }
    // Handle old format (type, productId, packageId)
    else if (type === 'subscription' && productId) {
      checkout = await createCheckoutSession(productId, user.id, user.email!)
    } else if (type === 'credits' && packageId) {
      checkout = await createCreditPurchaseCheckout(user.id, user.email!, packageId)
    } else {
      return NextResponse.json({ 
        error: 'Invalid checkout parameters',
        details: 'Expected either (type, productId/packageId) or (priceId, mode)'
      }, { status: 400 })
    }
    
    return NextResponse.json({ url: checkout.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

// Also support GET for checking checkout status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const checkoutId = searchParams.get('checkout_id')
    
    if (!checkoutId) {
      return NextResponse.json({ error: 'Missing checkout_id' }, { status: 400 })
    }
    
    // Optionally fetch checkout status from Polar
    // const checkout = await polar.checkouts.get(checkoutId)
    
    return NextResponse.json({ status: 'pending', checkoutId })
  } catch (error) {
    console.error('Checkout status error:', error)
    return NextResponse.json({ error: 'Failed to fetch checkout status' }, { status: 500 })
  }
}
