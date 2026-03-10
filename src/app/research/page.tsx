'use client'

import { motion } from 'framer-motion'
import { BarChart3, BookOpen, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { MarketResearch } from '@/components/research/MarketResearch'
import { NeonCard } from '@/components/ui/NeonCard'

export default function ResearchPage() {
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
                <BarChart3 className="w-5 h-5 text-purple-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Market Research</h1>
            </div>
            <p className="text-gray-400 ml-13">
              AI-powered market analysis, competitor research, and trend spotting.
            </p>
          </motion.div>

          <MarketResearch />

          {/* Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">Research Capabilities</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Market size and growth analysis</li>
                <li>• Competitor SWOT analysis</li>
                <li>• Emerging trend identification</li>
                <li>• Customer sentiment analysis</li>
                <li>• Pricing strategy insights</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Real-time data aggregation</li>
                <li>• Automated competitor tracking</li>
                <li>• Predictive market forecasting</li>
                <li>• Opportunity scoring</li>
                <li>• Risk assessment reports</li>
              </ul>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}