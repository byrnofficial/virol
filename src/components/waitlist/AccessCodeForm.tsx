'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Key, ArrowRight, Lock, Unlock } from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { useRouter } from 'next/navigation'

export function AccessCodeForm() {
  const [code, setCode] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (code === process.env.NEXT_PUBLIC_WAITLIST_ACCESS_CODE || code === 'NEXUS2024') {
      setIsUnlocked(true)
      setTimeout(() => {
        router.push('/app')
      }, 1500)
    } else {
      setError('Invalid access code. Please check your email.')
    }

    setIsSubmitting(false)
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="text-center mb-6">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white">Enter Access Code</h3>
              <p className="text-sm text-gray-400 mt-1">
                Have a code? Unlock the platform
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400/60" />
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g., NEXUS2024)"
                  required
                  className="input-cyber pl-12 pr-4 uppercase tracking-wider"
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 text-sm text-center"
                >
                  {error}
                </motion.p>
              )}

              <GlowButton
                type="submit"
                variant="secondary"
                size="md"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Verifying...</span>
                ) : (
                  <>
                    Unlock Platform
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </GlowButton>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-16 h-16 mx-auto bg-gradient-to-br from-green-500 to-cyan-500 rounded-full flex items-center justify-center mb-4"
            >
              <Unlock className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold gradient-text mb-2">Access Granted</h3>
            <p className="text-gray-400 text-sm">Redirecting to the platform...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}