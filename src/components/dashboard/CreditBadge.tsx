'use client'

import { useCredits } from '@/hooks/useCredits'
import { Zap, Loader2 } from 'lucide-react'
import Link from 'next/link'

export default function CreditBadge() {
  const { credits, monthlyCredits, isLoading } = useCredits()
  const totalCredits = credits + monthlyCredits

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800/50 rounded-full">
        <Loader2 className="w-4 h-4 text-gray-500 animate-spin" />
        <span className="text-gray-500 text-sm">...</span>
      </div>
    )
  }

  const getCreditColor = () => {
    if (totalCredits <= 10) return 'text-red-400 bg-red-500/10 border-red-500/30'
    if (totalCredits <= 50) return 'text-amber-400 bg-amber-500/10 border-amber-500/30'
    return 'text-orange-400 bg-orange-500/10 border-orange-500/30'
  }

  return (
    <Link 
      href="/app/settings?tab=billing"
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all hover:scale-105 ${getCreditColor()}`}
    >
      <Zap className="w-4 h-4" />
      <span className="font-medium text-sm">{totalCredits} credits</span>
    </Link>
  )
}
