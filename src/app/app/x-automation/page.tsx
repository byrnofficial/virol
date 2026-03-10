'use client'

import { motion } from 'framer-motion'
import { 
  Twitter,
  Play,
  Pause,
  Settings,
  BarChart3,
  Calendar,
  Plus,
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle,
  Zap
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'

const accounts = [
  { id: 1, handle: '@alexcontent', followers: '12.5K', status: 'connected', avatar: null },
  { id: 2, handle: '@techdaily', followers: '45.2K', status: 'connected', avatar: null },
]

const scheduledPosts = [
  {
    id: 1,
    content: 'Just dropped a new video on productivity hacks! 🚀 Check it out and let me know your thoughts. Link in bio 👆',
    scheduledFor: 'Today, 3:00 PM',
    status: 'scheduled',
    account: '@alexcontent',
  },
  {
    id: 2,
    content: 'Thread: 10 AI tools that will 10x your content creation speed 🧵',
    scheduledFor: 'Tomorrow, 9:00 AM',
    status: 'scheduled',
    account: '@techdaily',
  },
  {
    id: 3,
    content: 'Behind the scenes of creating viral shorts 📹 The process might surprise you...',
    scheduledFor: 'Mar 12, 2:00 PM',
    status: 'draft',
    account: '@alexcontent',
  },
]

const analytics = {
  postsThisWeek: 24,
  engagement: '4.8%',
  newFollowers: '+1,240',
  impressions: '89.5K',
}

export default function XAutomationPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [isAutomationRunning, setIsAutomationRunning] = useState(true)

  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <Twitter className="w-6 h-6 text-green-400" />
            <h1 className="text-lg font-medium text-white">X Automation</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-neutral-900/40 border border-white/10 rounded-lg text-white hover:bg-neutral-900/60 transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <Link href="/app/x-automation/create">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-black rounded-lg text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                New Post
              </motion.button>
            </Link>
          </div>
        </header>

        <main className="p-6 max-w-7xl mx-auto">
          {/* Automation Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-green-500/10 to-teal-500/10 border border-green-500/20 rounded-2xl p-6 mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h2 className="text-white font-medium">AI Automation</h2>
                  <p className="text-neutral-400 text-sm">
                    Automatically generate and post content based on your preferences
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAutomationRunning(!isAutomationRunning)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  isAutomationRunning
                    ? 'bg-green-500 text-black hover:bg-green-400'
                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                }`}
              >
                {isAutomationRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Running
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Start
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Connected Accounts */}
          <div className="mb-8">
            <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-4">Connected Accounts</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {accounts.map((account) => (
                <motion.div
                  key={account.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-neutral-900/40 border border-white/10 rounded-2xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center">
                      <Twitter className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{account.handle}</p>
                      <p className="text-neutral-400 text-sm">{account.followers} followers</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      Connected
                    </span>
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-neutral-400" />
                    </button>
                  </div>
                </motion.div>
              ))}
              
              {/* Add Account */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="h-full min-h-[80px] border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center gap-2 hover:border-green-500/50 hover:bg-green-500/5 transition-all"
              >
                <Plus className="w-5 h-5 text-neutral-400" />
                <span className="text-neutral-400 font-medium">Connect Account</span>
              </motion.button>
            </div>
          </div>

          {/* Analytics Overview */}
          <div className="mb-8">
            <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-4">Performance (Last 7 Days)</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Posts', value: analytics.postsThisWeek, change: '+12%' },
                { label: 'Engagement', value: analytics.engagement, change: '+0.8%' },
                { label: 'New Followers', value: analytics.newFollowers, change: '+24%' },
                { label: 'Impressions', value: analytics.impressions, change: '+156%' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-neutral-900/40 border border-white/10 rounded-2xl p-5"
                >
                  <p className="text-neutral-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-medium text-white mb-1">{stat.value}</p>
                  <span className="text-green-400 text-xs">{stat.change}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scheduled Posts */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Scheduled Posts</h2>
              <Link href="/app/x-automation/schedule" className="text-green-400 text-sm hover:text-green-300">
                View Calendar →
              </Link>
            </div>

            <div className="space-y-3">
              {scheduledPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-neutral-900/40 border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-white mb-2 line-clamp-2">{post.content}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-neutral-500">{post.account}</span>
                        <span className="flex items-center gap-1 text-neutral-400">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.scheduledFor}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        post.status === 'scheduled'
                          ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                          : 'bg-neutral-500/10 text-neutral-400 border border-neutral-500/20'
                      }`}>
                        {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                      </span>
                      <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 text-neutral-400" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
