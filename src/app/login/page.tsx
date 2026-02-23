'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Flame, 
  Mail, 
  Lock, 
  ArrowRight, 
  Chrome, 
  Twitter,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import Link from 'next/link'

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Redirect to onboarding
    window.location.href = '/onboarding'
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text-fire">VIROL</span>
          </Link>

          {/* Header */}
          <h1 className="text-3xl font-bold text-white mb-2">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="text-gray-400 mb-8">
            {isSignUp 
              ? 'Start scaling your content with AI' 
              : 'Sign in to continue growing your brand'}
          </p>

          {/* OAuth Buttons */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#111111] border border-orange-500/20 rounded-xl text-white hover:border-orange-500/40 transition-colors">
              <Chrome className="w-5 h-5 text-red-400" />
              Continue with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#111111] border border-orange-500/20 rounded-xl text-white hover:border-orange-500/40 transition-colors">
              <Twitter className="w-5 h-5 text-blue-400" />
              Continue with X
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-800" />
            <span className="text-gray-500 text-sm">or continue with email</span>
            <div className="flex-1 h-px bg-gray-800" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full pl-12 pr-4 py-3 bg-[#111111] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 z-10" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-3 bg-[#111111] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white z-10"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className="flex justify-end">
                <a href="#" className="text-sm text-orange-400 hover:text-orange-300">
                  Forgot password?
                </a>
              </div>
            )}

            <GlowButton type="submit" variant="primary" size="lg" className="w-full">
              {isSignUp ? 'Create Account' : 'Sign In'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </GlowButton>
          </form>

          {/* Toggle */}
          <p className="mt-6 text-center text-gray-400">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-orange-400 hover:text-orange-300 font-medium"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </motion.div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-amber-600/20" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/30 rounded-full blur-[150px] animate-orb" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/30 rounded-full blur-[150px] animate-orb" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="relative z-10 flex flex-col justify-center p-16">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-lg"
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-orange-400" />
              <span className="text-orange-400 font-medium">AI-Powered Growth</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Scale your content 10x faster
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Join 47,293 brands who are transforming their growth strategy with VIROL.
            </p>
            
            {/* Testimonial */}
            <div className="bg-[#111111]/80 backdrop-blur-xl rounded-2xl border border-orange-500/20 p-6">
              <p className="text-gray-300 mb-4">
                "VIROL replaced our entire marketing stack. What used to take 10 tools now takes one."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-amber-500" />
                <div>
                  <p className="text-white font-medium">Sarah Chen</p>
                  <p className="text-gray-500 text-sm">VP Growth, TechFlow</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
