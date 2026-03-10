import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { sendWelcomeEmail } from '@/lib/email'

// Credit packages (one-time purchases)
const CREDIT_PACKAGES: Record<string, { credits: number; name: string }> = {
  'price_credits_100': { credits: 100, name: '100 Credits' },
  'price_credits_300': { credits: 300, name: '300 Credits' },
  'price_credits_1000': { credits: 1000, name: '1000 Credits' },
}

// Subscription tiers with $29 starter (Blaze.ai style)
const SUBSCRIPTION_TIERS: Record<string, { tier: string; monthlyCredits: number; name: string }> = {
  'price_starter': { tier: 'starter', monthlyCredits: 1000, name: 'Starter' },
  'price_starter_yearly': { tier: 'starter', monthlyCredits: 1000, name: 'Starter (Yearly)' },
  'price_professional': { tier: 'professional', monthlyCredits: 3000, name: 'Professional' },
  'price_professional_yearly': { tier: 'professional', monthlyCredits: 3000, name: 'Professional (Yearly)' },
  'price_agency': { tier: 'agency', monthlyCredits: 10000, name: 'Agency' },
  'price_agency_yearly': { tier: 'agency', monthlyCredits: 10000, name: 'Agency (Yearly)' },
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const signature = request.headers.get('x-polar-signature')

    // Verify webhook signature (in production, implement proper verification)
    // For now, we'll trust the webhook source

    const { event, data } = payload

    const supabase = await createClient()

    switch (event) {
      case 'checkout.completed': {
        // Handle successful checkout
        const { customer_id, customer_email, metadata, product_id, price_id } = data
        const userId = metadata?.user_id

        if (!userId) {
          console.error('No user_id in checkout metadata')
          return NextResponse.json({ error: 'Missing user_id' }, { status: 400 })
        }

        // Check if it's a credit package purchase
        if (CREDIT_PACKAGES[price_id]) {
          const { credits, name } = CREDIT_PACKAGES[price_id]
          
          // Add credits to user account
          const { data: userData, error: fetchError } = await supabase
            .from('users')
            .select('credits')
            .eq('id', userId)
            .single()

          if (fetchError) {
            console.error('Failed to fetch user:', fetchError)
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
          }

          const newCredits = (userData?.credits || 0) + credits

          await supabase
            .from('users')
            .update({ credits: newCredits })
            .eq('id', userId)

          // Log the transaction
          await supabase.from('credit_transactions').insert({
            user_id: userId,
            amount: credits,
            feature: `Purchased: ${name}`,
            created_at: new Date().toISOString()
          })

          console.log(`Added ${credits} credits to user ${userId}`)
        }

        // Check if it's a subscription
        if (SUBSCRIPTION_TIERS[price_id]) {
          const { tier, monthlyCredits, name } = SUBSCRIPTION_TIERS[price_id]

          await supabase
            .from('users')
            .update({
              subscription_tier: tier,
              monthly_credits: monthlyCredits,
              subscription_id: data.subscription_id,
              subscription_status: 'active',
              updated_at: new Date().toISOString()
            })
            .eq('id', userId)

          console.log(`Activated ${tier} subscription for user ${userId}`)
        }

        break
      }

      case 'subscription.created': {
        const { customer_id, user_id, price_id, id: subscription_id } = data
        const tier = SUBSCRIPTION_TIERS[price_id]

        if (tier && user_id) {
          await supabase
            .from('users')
            .update({
              subscription_tier: tier.tier,
              monthly_credits: tier.monthlyCredits,
              subscription_id: subscription_id,
              subscription_status: 'active',
              updated_at: new Date().toISOString()
            })
            .eq('id', user_id)

          // Send welcome email for new subscribers
          const { data: userData } = await supabase
            .from('users')
            .select('email')
            .eq('id', user_id)
            .single()

          if (userData?.email) {
            await sendWelcomeEmail(userData.email, tier.name)
          }
        }
        break
      }

      case 'subscription.updated': {
        const { id: subscription_id, status, price_id, user_id } = data

        if (user_id) {
          await supabase
            .from('users')
            .update({
              subscription_status: status,
              updated_at: new Date().toISOString()
            })
            .eq('id', user_id)
        }
        break
      }

      case 'subscription.cancelled': {
        const { id: subscription_id, user_id } = data

        if (user_id) {
          await supabase
            .from('users')
            .update({
              subscription_status: 'cancelled',
              subscription_tier: null,
              monthly_credits: 0,
              updated_at: new Date().toISOString()
            })
            .eq('id', user_id)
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
  return NextResponse.json({ status: 'Webhook endpoint ready' })
}
