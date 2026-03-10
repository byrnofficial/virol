'use client'

import { motion } from 'framer-motion'
import { Wand2, Sparkles, Lightbulb } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { BRollGenerator } from '@/components/video/BRollGenerator'
import { NeonCard } from '@/components/ui/NeonCard'

const promptIdeas = [
  'Aerial view of bustling city intersection at night',
  'Close-up of coffee being poured in slow motion',
  'Abstract flowing data visualization particles',
  'Time-lapse of sunrise over mountain range',
  'Modern office space with people collaborating',
  'Ocean waves crashing on rocky shoreline',
  'Futuristic holographic interface displays',
  'Hands typing on laptop keyboard, shallow depth',
]

export default function BRollPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-[260px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-600/20 flex items-center justify-center">
                <Wand2 className="w-5 h-5 text-purple-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">B-Roll Generator</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Generate custom B-roll footage from text descriptions using AI.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Generator */}
            <div className="lg:col-span-2">
              <BRollGenerator />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Prompt Ideas */}
              <NeonCard glowColor="cyan">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  <h3 className="text-lg font-semibold text-white">Prompt Ideas</h3>
                </div>
                <div className="space-y-2">
                  {promptIdeas.map((idea, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="w-full text-left p-3 rounded-lg bg-[#0a0a0f] border border-cyan-500/10 hover:border-cyan-500/30 text-sm text-gray-400 hover:text-white transition-all"
                    >
                      {idea}
                    </motion.button>
                  ))}
                </div>
              </NeonCard>

              {/* Tips */}
              <NeonCard glowColor="pink">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-pink-400" />
                  Best Practices
                </h3>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400">•</span>
                    Be specific about lighting and mood
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400">•</span>
                    Include camera angles and movements
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400">•</span>
                    Mention color palettes for consistency
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400">•</span>
                    Keep prompts under 100 words
                  </li>
                </ul>
              </NeonCard>

              {/* Credits */}
              <div className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-xl border border-purple-500/20 p-4">
                <h4 className="text-sm font-medium text-white mb-2">Credits per Generation</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>3-5 seconds</span>
                    <span className="text-purple-400">50 credits</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>6-10 seconds</span>
                    <span className="text-purple-400">100 credits</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>11-15 seconds</span>
                    <span className="text-purple-400">150 credits</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}