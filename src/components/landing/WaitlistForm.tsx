'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, CheckCircle, Sparkles, Zap, Copy, Check, Gift, Crown, Star } from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'

const perks = [
  { icon: Crown, text: "50% OFF for life" },
  { icon: Gift, text: "Mystery gift ($500+ value)" },
  { icon: Star, text: "Founder badge on profile" },
  { icon: Zap, text: "Priority feature requests" },
]

export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{passcode: string, existing: boolean} | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok || response.status === 200) {
        setResult({ passcode: data.passcode, existing: data.existing })
        setEmail('')
      } else {
        setError(data.error || 'Something went wrong')
      }
    } catch (err) {
      setError('Failed to submit. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const copyPasscode = () => {
    if (result?.passcode) {
      navigator.clipboard.writeText(result.passcode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-2">
          {result.existing ? "You're on the list!" : "Welcome to the waitlist!"}
        </h3>
        
        <p className="text-gray-400 mb-6">
          {result.existing 
            ? "Your exclusive access code is still valid."
            : "You're #8,247 in line. Here's your VIP access code:"
          }
        </p>

        {/* Passcode Display */}
        <div className="bg-[#0a0a0a] rounded-xl p-6 border border-orange-500/30 mb-6">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Your Beta Access Code</p>
          <div className="flex items-center justify-center gap-3">
            <code className="text-3xl font-mono font-bold text-orange-400 tracking-wider">
              {result.passcode}
            </code>
            <button
              onClick={copyPasscode}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-gray-400" />}
            </button>
          </div>
        </div>

        {/* Enter Beta CTA */}
        <a
          href={`/login?code=${result.passcode}`}
          className="inline-flex items-center justify-center gap-2 w-full px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all"
        >
          <Sparkles className="w-5 h-5" />
          Enter Beta Arena
          <ArrowRight className="w-5 h-5" />
        </a>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Perks Banner */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border border-amber-500/30 p-5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Crown className="w-5 h-5 text-amber-400" />
            <span className="text-amber-400 font-semibold">VIP Beta Access Perks</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {perks.map((perk, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <perk.icon className="w-4 h-4 text-orange-400" />
                <span className="text-gray-300">{perk.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
            className="w-full pl-12 pr-4 py-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none transition-all"
          />
        </div>

        {error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm">
            {error}
          </motion.p>
        )}

        <GlowButton type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Join the Waitlist
            </>
          )}
        </GlowButton>

        <p className="text-xs text-gray-600 text-center">
          Join 10,000+ founders & marketers. No spam, unsubscribe anytime.
        </p>
      </form>
    </div>
  )
}