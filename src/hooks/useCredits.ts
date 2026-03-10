'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { User, AuthChangeEvent, Session } from '@supabase/supabase-js'

interface CreditBalance {
  credits: number
  monthly_credits: number
  subscription_tier: string | null
}

interface UseCreditsReturn {
  credits: number
  monthlyCredits: number
  subscriptionTier: string | null
  isLoading: boolean
  error: string | null
  user: User | null
  hasEnoughCredits: (amount: number) => boolean
  deductCredits: (amount: number, feature: string) => Promise<boolean>
  refreshCredits: () => Promise<void>
}

export function useCredits(): UseCreditsReturn {
  const supabase = createClient()
  const [user, setUser] = useState<User | null>(null)
  const [balance, setBalance] = useState<CreditBalance>({
    credits: 0,
    monthly_credits: 0,
    subscription_tier: null
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Get current user
  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      setUser(authUser)
    }
    getUser()

    // Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event: AuthChangeEvent, session: Session | null) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  const fetchCredits = useCallback(async () => {
    if (!user) {
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      const response = await fetch('/api/credits')
      if (!response.ok) throw new Error('Failed to fetch credits')
      const data = await response.json()
      setBalance(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setIsLoading(false)
    }
  }, [user])

  useEffect(() => {
    fetchCredits()
  }, [fetchCredits])

  const hasEnoughCredits = useCallback((amount: number): boolean => {
    return (balance.credits + balance.monthly_credits) >= amount
  }, [balance])

  const deductCredits = useCallback(async (amount: number, feature: string): Promise<boolean> => {
    if (!user) return false

    try {
      const response = await fetch('/api/credits/deduct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, feature })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to deduct credits')
      }

      const data = await response.json()
      setBalance(data.balance)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      return false
    }
  }, [user])

  return {
    credits: balance.credits,
    monthlyCredits: balance.monthly_credits,
    subscriptionTier: balance.subscription_tier,
    isLoading,
    error,
    user,
    hasEnoughCredits,
    deductCredits,
    refreshCredits: fetchCredits
  }
}
