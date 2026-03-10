'use client'

import { motion } from 'framer-motion'
import { 
  Video, 
  Users, 
  TrendingUp, 
  DollarSign,
  Zap,
  Plus
} from 'lucide-react'
import Link from 'next/link'
import { Sidebar } from '@/components/dashboard/Sidebar'

const stats = [
  {
    title: 'Total Views',
    value: '2.4M',
    change: '+23.5%',
    icon: Video,
  },
  {
    title: 'New Followers',
    value: '12.8K',
    change: '+15.2%',
    icon: Users,
  },
  {
    title: 'Engagement Rate',
    value: '8.4%',
    change: '+4.1%',
    icon: TrendingUp,
  },
  {
    title: 'Credits',
    value: '1,250',
    change: 'Available',
    icon: Zap,
  },
]

const quickActions = [
  { name: 'Create Short', href: '/app/shorts/create', icon: Plus, color: 'bg-green-500' },
  { name: 'X Automation', href: '/app/x-automation', icon: Zap, color: 'bg-teal-500' },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
          <h1 className="text-lg font-medium text-white">Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400 font-medium">1,250 credits</span>
            </div>
          </div>
        </header>
        
        <main className="p-6">
          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-medium text-white mb-2">
              Welcome back, <span className="text-green-400">Alex</span>
            </h1>
            <p className="text-neutral-400">
              Here's what's happening with your content today.
            </p>
          </motion.div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-4">Quick Actions</h2>
            <div className="flex gap-4">
              {quickActions.map((action) => (
                <Link key={action.name} href={action.href}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-3 px-5 py-3 rounded-xl ${action.color} text-white font-medium shadow-lg shadow-green-500/20`}
                  >
                    <action.icon className="w-5 h-5" />
                    {action.name}
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:bg-neutral-900/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-xs text-green-400 font-medium">{stat.change}</span>
                </div>
                <p className="text-2xl font-medium text-white mb-1">{stat.value}</p>
                <p className="text-sm text-neutral-400">{stat.title}</p>
              </motion.div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-medium text-white mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { action: 'Generated YouTube Short', time: '2 hours ago', status: 'Published' },
                { action: 'Created X Thread', time: '4 hours ago', status: 'Scheduled' },
                { action: 'Generated Thumbnail', time: '6 hours ago', status: 'Completed' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-white font-medium">{item.action}</p>
                    <p className="text-sm text-neutral-400">{item.time}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
