'use client'

import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, TrendingDown, Users, Eye, MousePointer, Share2 } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { StatCard } from '@/components/dashboard/StatCard'

export default function InsightsPage() {
  const stats = [
    { title: 'Total Views', value: '124.5K', change: 12, icon: Eye, color: 'cyan' as const },
    { title: 'Engagement Rate', value: '8.4%', change: 2.1, icon: MousePointer, color: 'purple' as const },
    { title: 'New Followers', value: '3,847', change: 15, icon: Users, color: 'green' as const },
    { title: 'Shares', value: '2,156', change: -3, icon: Share2, color: 'pink' as const },
  ]

  const topContent = [
    { title: '10 AI Tools Every Marketer Needs', views: '45.2K', engagement: '12.4%' },
    { title: 'Social Media Trends 2026', views: '32.1K', engagement: '9.8%' },
    { title: 'Email Automation Guide', views: '28.7K', engagement: '8.2%' },
    { title: 'Case Study: TechCorp Success', views: '18.5K', engagement: '15.1%' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <div className="ml-[280px] min-h-screen">
        <Header />
        
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-600/20 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Insights</h1>
                <p className="text-gray-400">Analytics and performance metrics</p>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Chart Placeholder */}
            <NeonCard glowColor="orange">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Performance Overview</h2>
                <select className="bg-[#1a1a1a] text-white text-sm px-3 py-2 rounded-lg border border-gray-800">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                </select>
              </div>
              <div className="h-64 bg-[#0a0a0a] rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                  <p className="text-gray-500">Performance chart visualization</p>
                </div>
              </div>
            </NeonCard>

            {/* Top Content */}
            <NeonCard glowColor="blue">
              <h2 className="text-xl font-semibold text-white mb-6">Top Performing Content</h2>
              <div className="space-y-4">
                {topContent.map((content, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-[#0a0a0a] rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-700">{i + 1}</span>
                      <div>
                        <p className="text-white font-medium text-sm">{content.title}</p>
                        <p className="text-xs text-gray-500">{content.views} views</p>
                      </div>
                    </div>
                    <span className="text-green-400 text-sm font-medium">{content.engagement}</span>
                  </div>
                ))}
              </div>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}