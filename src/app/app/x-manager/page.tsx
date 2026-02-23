'use client'

import { motion } from 'framer-motion'
import { Twitter, TrendingUp, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { XManager } from '@/components/xmanager/XManager'
import { NeonCard } from '@/components/ui/NeonCard'

export default function XManagerPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-600/20 flex items-center justify-center">
                <Twitter className="w-5 h-5 text-blue-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">X Manager</h1>
            </div>
            <p className="text-gray-400 ml-13">
              AI-powered X/Twitter management with scheduling, analytics, and growth tools.
            </p>
          </motion.div>

          <XManager />

          {/* Tips Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Auto-generate thread hooks</li>
                <li>• Optimal posting time prediction</li>
                <li>• Engagement forecasting</li>
                <li>• Smart reply suggestions</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Growth Tips</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Post threads 2-3x per week</li>
                <li>• Engage within first 30 mins</li>
                <li>• Use AI to find trending topics</li>
                <li>• Reply to larger accounts</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="blue">
              <h3 className="text-lg font-semibold text-white mb-4">Connected Account</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                  <Twitter className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-white">@alexchen</p>
                  <p className="text-sm text-gray-400">12.4K followers</p>
                </div>
              </div>
              <button className="text-sm text-red-400 hover:text-red-300">
                Disconnect Account
              </button>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}