'use client'

import { motion } from 'framer-motion'
import { 
  Video, 
  Users, 
  TrendingUp, 
  Zap,
  Plus,
  ArrowUpRight,
  Activity,
  BarChart3,
  FolderOpen,
  Image,
  Twitter,
  Wand2,
  Settings,
  CreditCard,
  LogOut,
  Link2
} from 'lucide-react'
import Link from 'next/link'
import { Sidebar } from '@/components/dashboard/Sidebar'

const stats = [
  {
    title: 'Total Views',
    value: '2.4M',
    change: '+23.5%',
    icon: Video,
    trend: 'up',
  },
  {
    title: 'New Followers',
    value: '12.8K',
    change: '+15.2%',
    icon: Users,
    trend: 'up',
  },
  {
    title: 'Engagement Rate',
    value: '8.4%',
    change: '+4.1%',
    icon: TrendingUp,
    trend: 'up',
  },
  {
    title: 'Credits',
    value: '1,250',
    change: 'Available',
    icon: Zap,
    trend: 'neutral',
  },
]

const quickActions = [
  { 
    name: 'Create Short', 
    href: '/app/shorts/create', 
    icon: Video, 
    description: 'Generate viral short videos with AI',
    gradient: 'from-green-500 to-emerald-500',
    iconBg: 'bg-green-500/20'
  },
  { 
    name: 'X Automation', 
    href: '/app/x-automation', 
    icon: Twitter, 
    description: 'Automate your X/Twitter content',
    gradient: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-emerald-500/20'
  },
  { 
    name: 'Thumbnail Express', 
    href: '/app/shorts/thumbnail', 
    icon: Image, 
    description: 'Generate AI thumbnails instantly',
    gradient: 'from-teal-500 to-cyan-500',
    iconBg: 'bg-teal-500/20'
  },
  { 
    name: 'Media Library', 
    href: '/app/media-library', 
    icon: FolderOpen, 
    description: 'Manage your media assets',
    gradient: 'from-cyan-500 to-blue-500',
    iconBg: 'bg-cyan-500/20'
  },
]

const recentActivity = [
  { action: 'Generated YouTube Short', time: '2 hours ago', status: 'Published', type: 'video', icon: Video },
  { action: 'Created X Thread', time: '4 hours ago', status: 'Scheduled', type: 'social', icon: Twitter },
  { action: 'Generated Thumbnail', time: '6 hours ago', status: 'Completed', type: 'design', icon: Image },
  { action: 'Media uploaded', time: '8 hours ago', status: 'Processed', type: 'media', icon: FolderOpen },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0
  }
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Background Gradient */}
      <div className="fixed top-0 w-full h-screen -z-10 opacity-30" style={{ 
        maskImage: 'linear-gradient(to bottom, transparent, black 0%, black 60%, transparent)', 
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 0%, black 60%, transparent)' 
      }}>
        <div className="-translate-x-1/2 blur-[120px] bg-green-900/30 w-[800px] h-[600px] rounded-full absolute top-0 left-1/2" />
        <div className="translate-x-1/4 blur-[100px] bg-emerald-900/20 w-[600px] h-[400px] rounded-full absolute top-40 right-0" />
      </div>

      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#050505]/50 backdrop-blur-xl sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-medium text-white tracking-tight">Dashboard</h1>
            <span className="px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 text-xs border border-green-500/20 font-medium">
              Pro Plan
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400 font-medium">1,250 credits</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
          </div>
        </header>
        
        <main className="p-6 max-w-7xl mx-auto">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-sm border-green-500/20 bg-green-500/10 text-green-300 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-green-400"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Welcome back
            </div>
            <h1 className="text-4xl sm:text-5xl font-medium text-white tracking-tight mb-3">
              Ready to create something <span className="text-green-300">viral?</span>
            </h1>
            <p className="text-neutral-400 text-lg max-w-2xl">
              Here's what's happening with your content today. You have 1,250 credits available.
            </p>
          </motion.div>

          {/* Quick Actions Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <Wand2 className="w-4 h-4 text-green-400" />
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <motion.div key={action.name} variants={itemVariants}>
                  <Link href={action.href} className="group block">
                    <div className="relative overflow-hidden rounded-2xl bg-neutral-900/40 border border-white/10 p-6 hover:border-green-500/30 transition-all duration-300 hover:bg-neutral-900/60 h-full">
                      <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                      <div className="relative z-10">
                        <div className={`w-12 h-12 rounded-xl ${action.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <action.icon className="w-6 h-6 text-green-400" />
                        </div>
                        <h3 className="text-lg font-medium text-white mb-1 group-hover:text-green-300 transition-colors">{action.name}</h3>
                        <p className="text-sm text-neutral-400">{action.description}</p>
                        <div className="mt-4 flex items-center text-green-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Get Started <ArrowUpRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-4 h-4 text-green-400" />
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Performance</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.title}
                  variants={itemVariants}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-neutral-900/40 border border-white/10 p-6 hover:border-green-500/30 transition-all duration-300 hover:bg-neutral-900/60">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                          <stat.icon className="w-6 h-6 text-green-400" />
                        </div>
                        <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-400' : 'text-neutral-400'}`}>
                          {stat.change}
                        </span>
                      </div>
                      <p className="text-3xl font-medium text-white mb-1 tracking-tight">{stat.value}</p>
                      <p className="text-sm text-neutral-400">{stat.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-2"
            >
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-4 h-4 text-green-400" />
                <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Recent Activity</h2>
              </div>
              <div className="rounded-2xl bg-neutral-900/40 border border-white/10 p-6">
                <div className="space-y-1">
                  {recentActivity.map((activity, index) => (
                    <motion.div 
                      key={index}
                      variants={itemVariants}
                      className="flex items-center justify-between py-4 border-b border-white/5 last:border-0 hover:bg-white/5 px-4 -mx-4 rounded-lg transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                          <activity.icon className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium group-hover:text-green-300 transition-colors">{activity.action}</p>
                          <p className="text-sm text-neutral-500">{activity.time}</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                        {activity.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Growth Overview */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Growth</h2>
              </div>
              <div className="rounded-2xl bg-neutral-900/40 border border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-3xl font-medium text-white">+47.2%</p>
                    <p className="text-sm text-neutral-400">Growth this week</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                  </div>
                </div>
                
                {/* Mini Chart */}
                <div className="h-32 flex items-end justify-between gap-2">
                  {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div 
                        className="w-full bg-gradient-to-t from-green-500/30 to-green-500/70 rounded-t-lg transition-all hover:from-green-500/50 hover:to-green-500/90"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-neutral-500">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-6 rounded-2xl bg-neutral-900/40 border border-white/10 p-6">
                <h3 className="text-sm font-medium text-white mb-4">Quick Links</h3>
                <div className="space-y-2">
                  <Link href="/app/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group">
                    <Settings className="w-4 h-4 text-neutral-400 group-hover:text-green-400 transition-colors" />
                    <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">Settings</span>
                  </Link>
                  <Link href="/app/accounts" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group">
                    <Link2 className="w-4 h-4 text-neutral-400 group-hover:text-green-400 transition-colors" />
                    <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">Connected Accounts</span>
                  </Link>
                  <Link href="/app/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group">
                    <CreditCard className="w-4 h-4 text-neutral-400 group-hover:text-green-400 transition-colors" />
                    <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">Billing & Credits</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
