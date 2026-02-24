import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createCheckoutSession, createCreditPurchaseCheckout } from '@/lib/polar'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const body = await request.json()
    const { type, productId, packageId } = body
    
    let checkout
    
    if (type === 'subscription' && productId) {
      checkout = await createCheckoutSession(productId, user.id, user.email!)
    } else if (type === 'credits' && packageId) {
      checkout = await createCreditPurchaseCheckout(user.id, user.email!, packageId)
    } else {
      return NextResponse.json({ error: 'Invalid checkout type' }, { status: 400 })
    }
    
    return NextResponse.json({ url: checkout.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout' },
      { status: 500 }
    )
  }
}
