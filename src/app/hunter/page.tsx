'use client'

import { motion } from 'framer-motion'
import { Crosshair, Target, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { Hunter } from '@/components/hunter/Hunter'
import { NeonCard } from '@/components/ui/NeonCard'

export default function HunterPage() {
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500/20 to-orange-600/20 flex items-center justify-center">
                <Crosshair className="w-5 h-5 text-red-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Hunter</h1>
            </div>
            <p className="text-gray-400 ml-13">
              AI-powered lead generation and prospecting. Find, enrich, and connect with your ideal customers.
            </p>
          </motion.div>

          <Hunter />

          {/* Tips Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">Precision Targeting</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Filter by industry, size, tech stack</li>
                <li>• Intent-based scoring</li>
                <li>• Real-time data verification</li>
                <li>• Buying signal detection</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Enrichment</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Deep profile research</li>
                <li>• Tech stack analysis</li>
                <li>• Engagement history</li>
                <li>• Personalized outreach scripts</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="red">
              <h3 className="text-lg font-semibold text-white mb-4">Data Sources</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">LinkedIn</span>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Company Databases</span>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Job Boards</span>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">News & Signals</span>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
              </div>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}