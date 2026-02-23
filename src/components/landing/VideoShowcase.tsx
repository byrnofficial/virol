'use client'

import { motion } from 'framer-motion'
import { Play, Volume2, Maximize, Sparkles } from 'lucide-react'
import { useState } from 'react'

export function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 text-sm font-medium">See It In Action</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Watch NEXUS AI <span className="gradient-text-fire">Transform</span> Marketing
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See how our AI agents plan, create, and execute entire marketing campaigns in minutes—not weeks.
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/30 via-amber-500/30 to-orange-500/30 rounded-3xl blur-2xl opacity-50" />
          
          {/* Video Frame */}
          <div className="relative bg-[#12121a] rounded-2xl overflow-hidden border border-orange-500/20">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a1a] border-b border-gray-800">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 mx-4">
                <div className="max-w-md mx-auto bg-[#0a0a0a] rounded-lg px-4 py-1.5 text-center text-sm text-gray-500">
                  app.nexus.ai/dashboard
                </div>
              </div>
              <div className="flex gap-3">
                <Volume2 className="w-4 h-4 text-gray-500" />
                <Maximize className="w-4 h-4 text-gray-500" />
              </div>
            </div>

            {/* Video Content / Placeholder */}
            <div className="relative aspect-video bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
              {!isPlaying ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Animated Background */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
                  </div>
                  
                  {/* Play Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPlaying(true)}
                    className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30"
                  >
                    <Play className="w-10 h-10 text-white ml-1" fill="white" />
                  </motion.button>

                  {/* Video Info */}
                  <div className="absolute bottom-8 left-8 right-8">
                    <p className="text-white/80 text-sm mb-2">Product Demo • 3:45</p>
                    <h3 className="text-white text-xl font-semibold">See how NEXUS AI creates a complete marketing campaign</h3>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a]">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Loading video...</p>
                    <p className="text-gray-500 text-sm mt-2">Upload your demo video to replace this placeholder</p>
                  </div>
                </div>
              )}

              {/* UI Mockup Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-8 left-8 right-8 h-16 bg-[#12121a]/80 backdrop-blur rounded-xl border border-white/10" />
                <div className="absolute top-32 left-8 w-64 bottom-8 bg-[#12121a]/80 backdrop-blur rounded-xl border border-white/10" />
                <div className="absolute top-32 left-80 right-8 bottom-8 bg-[#12121a]/80 backdrop-blur rounded-xl border border-white/10" />
              </div>
            </div>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {['AI Content Generation', 'Auto-Scheduling', 'Analytics', 'A/B Testing'].map((feature, i) => (
              <div key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm">
                {feature}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}