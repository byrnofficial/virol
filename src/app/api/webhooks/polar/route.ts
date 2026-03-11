import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { createHmac } from 'crypto'

const WEBHOOK_SECRET = process.env.POLAR_WEBHOOK_SECRET

// Credit packages (one-time purchases) using product IDs
const CREDIT_PACKAGES: Record<string, { credits: number; name: string }> = {
  // Product IDs from environment variables
  [process.env.POLAR_CREDITS_100_PRODUCT_ID || '6c5d469f-c435-4c4f-bc44-5ac83f477963']: { credits: 100, name: '100 Credits' },
  [process.env.POLAR_CREDITS_300_PRODUCT_ID || '10724eff-06df-4185-902b-d40dc0e4100f']: { credits: 300, name: '300 Credits' },
  [process.env.POLAR_CREDITS_1000_PRODUCT_ID || 'd405477d-9c2e-4213-8193-76f79faa4507']: { credits: 1000, name: '1000 Credits' },
}

// Subscription tiers using product IDs
const SUBSCRIPTION_TIERS: Record<string, { tier: string; monthlyCredits: number; name: string }> = {
  [process.env.POLAR_STARTER_PRODUCT_ID || '274776b7-3d3c-4cb1-81ba-a933255e744c']: { 
    tier: 'starter', 
    monthlyCredits: 500, 
    name: 'Starter' 
  },
  [process.env.POLAR_PROFESSIONAL_PRODUCT_ID || '8efd36ca-98ea-48b4-9d11-068abf11d3ef']: { 
    tier: 'professional', 
    monthlyCredits: 2000, 
    name: 'Professional' 
  },
  [process.env.POLAR_AGENCY_PRODUCT_ID || 'ebe437e9-a58d-409a-848a-97ccbb091745']: { 
    tier: 'agency', 
    monthlyCredits: 10000, 
    name: 'Agency' 
  },
}

// Verify webhook signature
function verifySignature(payload: string, signature: string | null): boolean {
  if (!WEBHOOK_SECRET || !signature) {
    console.warn('Missing webhook secret or signature')
    return false
  }

  try {
    const hmac = createHmac('sha256', WEBHOOK_SECRET)
    hmac.update(payload)
    const computed = hmac.digest('hex')
    return computed === signature
  } catch (error) {
    console.error('Signature verification error:', error)
    return false
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.text()
    const signature = request.headers.get('x-polar-signature')

    // Verify webhook signature
    if (!verifySignature(payload, signature)) {
      console.error('Invalid webhook signature')
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }

    const { event, data } = JSON.parse(payload)
    const supabase = await createClient()

    console.log(`Received Polar webhook: ${event}`, data)

    switch (event) {
      case 'checkout.completed': {
        // Handle successful checkout
        const { customer_id, customer_email, metadata, product_id, price_id } = data
        const userId = metadata?.userId || metadata?.user_id

        if (!userId) {
          console.error('No user_id in checkout metadata')
          return NextResponse.json({ error: 'Missing user_id' }, { status: 400 })
        }

        // Check if it's a credit package purchase
        if (CREDIT_PACKAGES[product_id]) {
          const { credits, name } = CREDIT_PACKAGES[product_id]
          
          // Add credits to user account
          const { data: userData, error: fetchError } = await supabase
            .from('profiles')
            .select('credits')
            .eq('id', userId)
            .single()

          if (fetchError) {
            console.error('Failed to fetch user:', fetchError)
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
          }

          const newCredits = (userData?.credits || 0) + credits

          await supabase
            .from('profiles')
            .update({ credits: newCredits })
            .eq('id', userId)

          // Log the transaction
          await supabase.from('credit_transactions').insert({
            user_id: userId,
            amount: credits,
            type: 'purchase',
            description: `Purchased: ${name}`,
            created_at: new Date().toISOString()
          })

          console.log(`Added ${credits} credits to user ${userId}`)
        }

        // Check if it's a subscription
        if (SUBSCRIPTION_TIERS[product_id]) {
          const { tier, monthlyCredits, name } = SUBSCRIPTION_TIERS[product_id]

          await supabase
            .from('profiles')
            .update({
              subscription_tier: tier,
              subscription_status: 'active',
              monthly_credits: monthlyCredits,
              credits: monthlyCredits, // Reset credits to monthly amount
              subscription_id: data.subscription_id || data.id,
              updated_at: new Date().toISOString()
            })
            .eq('id', userId)

          // Log subscription transaction
          await supabase.from('credit_transactions').insert({
            user_id: userId,
            amount: monthlyCredits,
            type: 'subscription',
            description: `Subscription: ${name}`,
            created_at: new Date().toISOString()
          })

          console.log(`Activated ${tier} subscription for user ${userId} with ${monthlyCredits} credits`)
        }

        break
      }

      case 'subscription.created': {
        const { customer_id, user_id, price_id, id: subscription_id, product_id, metadata: subMetadata } = data
        const userId = subMetadata?.userId || subMetadata?.user_id || user_id
        const tier = SUBSCRIPTION_TIERS[product_id]

        if (tier && userId) {
          await supabase
            .from('profiles')
            .update({
              subscription_tier: tier.tier,
              subscription_status: 'active',
              monthly_credits: tier.monthlyCredits,
              credits: tier.monthlyCredits,
              subscription_id: subscription_id,
              updated_at: new Date().toISOString()
            })
            .eq('id', userId)

          // Log subscription
          await supabase.from('credit_transactions').insert({
            user_id: userId,
            amount: tier.monthlyCredits,
            type: 'subscription',
            description: `New subscription: ${tier.name}`,
            created_at: new Date().toISOString()
          })

          console.log(`Created ${tier.tier} subscription for user ${userId}`)
        }
        break
      }

      case 'subscription.updated': {
        const { id: subscription_id, status, price_id, metadata } = data
        const userId = metadata?.userId || metadata?.user_id

        if (userId) {
          await supabase
            .from('profiles')
            .update({
              subscription_status: status,
              updated_at: new Date().toISOString()
            })
            .eq('id', userId)

          console.log(`Updated subscription status to ${status} for user ${userId}`)
        }
        break
      }

      case 'subscription.cancelled':
      case 'subscription.canceled': {
        const { id: subscription_id, metadata } = data
        const userId = metadata?.userId || metadata?.user_id

        if (userId) {
          await supabase
            .from('profiles')
            .update({
              subscription_status: 'cancelled',
              subscription_tier: null,
              monthly_credits: 0,
              updated_at: new Date().toISOString()
            })
            .eq('id', userId)

          console.log(`Cancelled subscription for user ${userId}`)
        }
        break
      }

      case 'subscription.renewed': {
        const { metadata, product_id } = data
        const userId = metadata?.userId || metadata?.user_id
        const tier = SUBSCRIPTION_TIERS[product_id]

        if (tier && userId) {
          // Reset credits to monthly amount on renewal
          await supabase
            .from('profiles')
            .update({
              credits: tier.monthlyCredits,
              subscription_status: 'active',
              updated_at: new Date().toISOString()
            })
            .eq('id', userId)

          // Log renewal
          await supabase.from('credit_transactions').insert({
            user_id: userId,
            amount: tier.monthlyCredits,
            type: 'renewal',
            description: `Subscription renewal: ${tier.name}`,
            created_at: new Date().toISOString()
          })

          console.log(`Renewed ${tier.tier} subscription for user ${userId}, reset to ${tier.monthlyCredits} credits`)
        }
        break
      }

      default:
        console.log(`Unhandled webhook event: ${event}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}

// Handle GET requests for webhook verification
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    status: 'Webhook endpoint ready',
    timestamp: new Date().toISOString()
  })
}
