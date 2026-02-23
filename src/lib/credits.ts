import { createClient } from './supabase/client'

const CREDIT_COSTS = {
  content: 10,
  video_clip: 50,
  broll: 75,
  social_post: 2,
  seo_analysis: 5,
  email_campaign: 15,
  research: 20,
  visual_design: 25,
  ad_campaign: 30,
  x_post: 2
} as const

type FeatureType = keyof typeof CREDIT_COSTS

export async function getUserCredits(userId: string): Promise<number> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('users')
    .select('credits')
    .eq('id', userId)
    .single()
  
  if (error || !data) return 0
  return data.credits || 0
}

export async function hasEnoughCredits(userId: string, featureType: FeatureType): Promise<boolean> {
  const credits = await getUserCredits(userId)
  return credits >= CREDIT_COSTS[featureType]
}

export async function useCredits(
  userId: string,
  featureType: FeatureType,
  description: string
): Promise<{ success: boolean; remainingCredits?: number; error?: string }> {
  const supabase = createClient()
  const cost = CREDIT_COSTS[featureType]
  
  // Check current credits
  const currentCredits = await getUserCredits(userId)
  if (currentCredits < cost) {
    return { 
      success: false, 
      error: `Insufficient credits. Need ${cost}, have ${currentCredits}.` 
    }
  }
  
  // Deduct credits
  const { error: updateError } = await supabase
    .from('users')
    .update({
      credits: currentCredits - cost,
      lifetime_credits_used: supabase.rpc('increment_lifetime_used', { amount: cost })
    })
    .eq('id', userId)
  
  if (updateError) {
    return { success: false, error: updateError.message }
  }
  
  // Record transaction
  await supabase.from('credit_transactions').insert({
    user_id: userId,
    amount: -cost,
    type: 'usage',
    feature_type: featureType,
    description
  })
  
  return { 
    success: true, 
    remainingCredits: currentCredits - cost 
  }
}

export async function addCredits(
  userId: string,
  amount: number,
  type: 'purchase' | 'bonus' | 'refund' | 'subscription' | 'rollover',
  description: string,
  metadata?: Record<string, unknown>
): Promise<boolean> {
  const supabase = createClient()
  
  // Get current credits
  const { data: user } = await supabase
    .from('users')
    .select('credits, lifetime_credits_earned')
    .eq('id', userId)
    .single()
  
  if (!user) return false
  
  // Update user
  const { error: updateError } = await supabase
    .from('users')
    .update({
      credits: (user.credits || 0) + amount,
      lifetime_credits_earned: (user.lifetime_credits_earned || 0) + amount
    })
    .eq('id', userId)
  
  if (updateError) return false
  
  // Record transaction
  const { error: transactionError } = await supabase
    .from('credit_transactions')
    .insert({
      user_id: userId,
      amount,
      type,
      description,
      metadata: metadata || {}
    })
  
  return !transactionError
}

export function getCreditCost(featureType: FeatureType): number {
  return CREDIT_COSTS[featureType]
}

export function getAllCreditCosts(): typeof CREDIT_COSTS {
  return { ...CREDIT_COSTS }
}

// Hook for React components
export function useCreditCosts() {
  return CREDIT_COSTS
}
