'use client'

import { motion } from 'framer-motion'
import { Search, BookOpen, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { SEOOptimizer } from '@/components/seo/SEOOptimizer'
import { NeonCard } from '@/components/ui/NeonCard'

const tips = [
  'Use your target keyword in the first 100 words',
  'Keep title tags under 60 characters',
  'Aim for 1500+ words for comprehensive content',
  'Include internal and external links',
  'Optimize images with alt text',
  'Use header tags (H1, H2, H3) for structure',
]

export default function SEOPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/20 to-cyan-600/20 flex items-center justify-center">
                <Search className="w-5 h-5 text-green-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">SEO Optimizer</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Analyze and optimize your content for better search engine rankings.
            </p>
          </motion.div>

          <SEOOptimizer />

          {/* Tips Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">SEO Best Practices</h3>
              </div>
              <ul className="space-y-3">
                {tips.map((tip, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-sm text-gray-400"
                  >
                    <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {index + 1}
                    </span>
                    {tip}
                  </motion.li>
                ))}
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  Real-time readability analysis
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  Keyword density tracking
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  Competitor keyword research
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  Content structure suggestions
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  Meta description optimization
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  Title tag recommendations
                </li>
              </ul>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}