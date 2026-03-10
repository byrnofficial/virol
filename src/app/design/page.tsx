'use client'

import { motion } from 'framer-motion'
import { Palette, Lightbulb, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { VisualDesign } from '@/components/design/VisualDesign'
import { NeonCard } from '@/components/ui/NeonCard'

export default function DesignPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-600/20 flex items-center justify-center">
                <Palette className="w-5 h-5 text-pink-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Visual Design Studio</h1>
            </div>
            <p className="text-gray-400 ml-13">
              AI-generated graphics, infographics, and visual content for your brand.
            </p>
          </motion.div>

          <VisualDesign />

          {/* Tips Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">Design Tips</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Be specific about colors and mood</li>
                <li>• Mention your brand guidelines</li>
                <li>• Include dimensions if needed</li>
                <li>• Describe the target audience</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Style transfer and matching</li>
                <li>• Automatic brand color application</li>
                <li>• Multi-format export</li>
                <li>• Smart layout suggestions</li>
              </ul>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}