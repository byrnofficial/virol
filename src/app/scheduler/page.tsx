'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { Scheduler } from '@/components/scheduler/Scheduler'
import { NeonCard } from '@/components/ui/NeonCard'

export default function SchedulerPage() {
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
                <Calendar className="w-5 h-5 text-pink-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Social Scheduler</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Plan, schedule, and automate your social media content across all platforms.
            </p>
          </motion.div>

          <Scheduler />

          {/* Tips */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">Best Times</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• X/Twitter: 9AM, 12PM, 3PM</li>
                <li>• LinkedIn: 8AM, 12PM, 5PM</li>
                <li>• Instagram: 11AM, 1PM, 7PM</li>
                <li>• Facebook: 9AM, 1PM, 3PM</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Auto-suggest optimal times</li>
                <li>• Generate captions</li>
                <li>• Content recycling</li>
                <li>• Engagement prediction</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="pink">
              <h3 className="text-lg font-semibold text-white mb-4">Connected Accounts</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">X/Twitter</span>
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">LinkedIn</span>
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Instagram</span>
                  <span className="text-yellow-400 text-sm">Pending</span>
                </div>
              </div>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}