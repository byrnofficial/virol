'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Mail, ArrowRight, Check, Volume2, Loader2 } from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { createClient } from '@/lib/supabase/client'

export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false)

  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const { error: supabaseError } = await supabase
        .from('waitlist')
        .insert([{ email, created_at: new Date().toISOString() }])

      if (supabaseError) {
        if (supabaseError.code === '23505') {
          setError('This email is already on the waitlist!')
        } else {
          throw supabaseError
        }
      } else {
        setIsSubmitted(true)
        generateTeaser()
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const generateTeaser = async () => {
    setIsGeneratingAudio(true)
    try {
      const response = await fetch('/api/generate-teaser', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          text: `Welcome to NEXUS AI. You've just taken the first step toward revolutionizing your marketing. Our AI will hunt trends, acquire customers, and distribute your content at scale. The future of marketing starts now.` 
        }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        setAudioUrl(url)
      }
    } catch (err) {
      console.error('Audio generation failed:', err)
    } finally {
      setIsGeneratingAudio(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400/60" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="input-cyber pl-12 pr-4"
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-sm"
              >
                {error}
              </motion.p>
            )}

            <GlowButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSubmitting}
              className="w-full"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Join the Future
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </GlowButton>

            <p className="text-xs text-center text-gray-500">
              Be the first to experience AI-powered marketing automation
            </p>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-20 h-20 mx-auto bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>

            <div>
              <h3 className="text-2xl font-bold gradient-text mb-2">
                You're In!
              </h3>
              <p className="text-gray-400">
                Welcome to the future of marketing. Check your email for confirmation.
              </p>
            </div>

            {isGeneratingAudio && (
              <div className="flex items-center justify-center gap-2 text-cyan-400">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span className="text-sm">Generating your personalized audio teaser...</span>
              </div>
            )}

            {audioUrl && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-[#0a0a0f] rounded-xl p-4 border border-cyan-500/20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Volume2 className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm font-medium">Your NEXUS AI Teaser</span>
                </div>
                <audio controls className="w-full" autoPlay>
                  <source src={audioUrl} type="audio/mpeg" />
                </audio>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}