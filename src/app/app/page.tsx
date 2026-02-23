'use client'

import { motion } from 'framer-motion'
import { 
  Video, 
  Users, 
  TrendingUp, 
  DollarSign,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { StatCard } from '@/components/dashboard/StatCard'
import { ActivityFeed } from '@/components/dashboard/ActivityFeed'
import { QuickActions } from '@/components/dashboard/QuickActions'

const stats = [
  {
    title: 'Total Views',
    value: '2.4M',
    change: 23.5,
    changeLabel: 'vs last month',
    icon: Video,
    color: 'cyan' as const,
  },
  {
    title: 'New Followers',
    value: '12.8K',
    change: 15.2,
    changeLabel: 'vs last month',
    icon: Users,
    color: 'purple' as const,
  },
  {
    title: 'Engagement Rate',
    value: '8.4%',
    change: 4.1,
    changeLabel: 'vs last month',
    icon: TrendingUp,
    color: 'green' as const,
  },
  {
    title: 'Revenue Generated',
    value: '$48.2K',
    change: 32.8,
    changeLabel: 'vs last month',
    icon: DollarSign,
    color: 'pink' as const,
  },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-[260px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, <span className="gradient-text">Alex</span>
            </h1>
            <p className="text-gray-400">
              Here's what's happening with your marketing campaigns today.
            </p>
          </motion.div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <QuickActions />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatCard key={stat.title} {...stat} delay={index * 0.1} />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Analytics Chart Placeholder */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Performance Overview</h3>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1.5 text-sm text-cyan-400 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                      7 Days
                    </button>
                    <button className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition-colors">
                      30 Days
                    </button>
                    <button className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition-colors">
                      90 Days
                    </button>
                  </div>
                </div>
                
                {/* Chart Placeholder */}
                <div className="h-64 flex items-end justify-between gap-2">
                  {[65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 50, 88].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-cyan-500/50 to-cyan-400/20 rounded-t-lg hover:from-cyan-400 hover:to-cyan-300/30 transition-all cursor-pointer group relative"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#0a0a0f] px-2 py-1 rounded text-xs text-white border border-cyan-500/20">
                        {height}%
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="flex justify-between mt-4 text-xs text-gray-500">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                </div>
              </div>

              {/* Platform Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { platform: 'X/Twitter', value: '45%', color: 'bg-cyan-500', icon: Activity },
                  { platform: 'YouTube', value: '32%', color: 'bg-red-500', icon: BarChart3 },
                  { platform: 'Email', value: '23%', color: 'bg-purple-500', icon: PieChart },
                ].map((item) => (
                  <div key={item.platform} className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-8 h-8 rounded-lg ${item.color}/20 flex items-center justify-center`}>
                        <item.icon className={`w-4 h-4 ${item.color.replace('bg-', 'text-')}`} />
                      </div>
                      <span className="text-sm font-medium text-white">{item.platform}</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">{item.value}</div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: item.value }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={`h-full ${item.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div>
              <ActivityFeed />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}