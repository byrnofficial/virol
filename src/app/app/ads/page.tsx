'use client'

import { motion } from 'framer-motion'
import { Target, TrendingUp, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { AdManager } from '@/components/ads/AdManager'
import { NeonCard } from '@/components/ui/NeonCard'

export default function AdsPage() {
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
                <Target className="w-5 h-5 text-green-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Ad Campaign Manager</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Create, manage, and optimize your ad campaigns across all platforms.
            </p>
          </motion.div>

          <AdManager />

          {/* Tips */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">Optimization Tips</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Test 3-5 ad variations minimum</li>
                <li>• Let campaigns run 3-5 days before optimizing</li>
                <li>• Focus on CTR above 2%</li>
                <li>• Retarget website visitors</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Auto-generate ad copy</li>
                <li>• Smart audience targeting</li>
                <li>• Budget optimization</li>
                <li>• Performance predictions</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="green">
              <h3 className="text-lg font-semibold text-white mb-4">Connected Accounts</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Meta Ads</span>
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Google Ads</span>
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">LinkedIn Ads</span>
                  <span className="text-gray-500 text-sm">Not connected</span>
                </div>
              </div>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}