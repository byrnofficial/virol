'use client'

import { motion } from 'framer-motion'
import { 
  Users, 
  CreditCard, 
  Activity,
  TrendingUp,
  Zap,
  Settings,
  Shield,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react'
import { PageWrapper } from '@/components/dashboard/PageWrapper'

const stats = [
  {
    title: 'Total Users',
    value: '2,847',
    change: '+12.5%',
    icon: Users,
    trend: 'up',
  },
  {
    title: 'Active Subscriptions',
    value: '1,523',
    change: '+8.2%',
    icon: CreditCard,
    trend: 'up',
  },
  {
    title: 'Credits Issued',
    value: '45.2M',
    change: '+23.1%',
    icon: Zap,
    trend: 'up',
  },
  {
    title: 'System Health',
    value: '99.9%',
    change: 'Operational',
    icon: Shield,
    trend: 'neutral',
  },
]

const recentUsers = [
  { name: 'Alex Johnson', email: 'alex@example.com', plan: 'Professional', status: 'active', joined: '2 hours ago' },
  { name: 'Sarah Williams', email: 'sarah@example.com', plan: 'Silver', status: 'active', joined: '5 hours ago' },
  { name: 'Mike Chen', email: 'mike@example.com', plan: 'Bronze', status: 'pending', joined: '1 day ago' },
  { name: 'Emma Davis', email: 'emma@example.com', plan: 'Professional', status: 'suspended', joined: '2 days ago' },
]

const systemAlerts = [
  { type: 'warning', message: 'High API usage detected on Eleven Labs', time: '10 min ago' },
  { type: 'success', message: 'Daily backup completed successfully', time: '1 hour ago' },
  { type: 'error', message: 'Failed webhook delivery to 2 users', time: '2 hours ago' },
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

export default function AdminPage() {
  return (
    <PageWrapper 
      title="Admin Panel" 
      subtitle="System administration and monitoring"
      badge="Admin"
    >
      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Users Table */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-green-400" />
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Recent Users</h2>
            </div>
            <button className="text-sm text-green-400 hover:text-green-300 transition-colors">
              View All →
            </button>
          </div>
          
          <div className="rounded-2xl bg-neutral-900/40 border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">User</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">Plan</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">Status</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-neutral-400">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user, index) => (
                    <tr key={index} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-sm font-medium">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-sm text-neutral-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs border border-green-500/20">
                          {user.plan}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`flex items-center gap-1.5 text-sm ${
                          user.status === 'active' ? 'text-green-400' : 
                          user.status === 'pending' ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {user.status === 'active' && <CheckCircle className="w-4 h-4" />}
                          {user.status === 'pending' && <Clock className="w-4 h-4" />}
                          {user.status === 'suspended' && <XCircle className="w-4 h-4" />}
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm text-neutral-400">
                        {user.joined}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Side Panel */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* System Alerts */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="w-4 h-4 text-green-400" />
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">System Alerts</h2>
            </div>
            <div className="rounded-2xl bg-neutral-900/40 border border-white/10 p-6 space-y-4">
              {systemAlerts.map((alert, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                  {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />}
                  {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />}
                  {alert.type === 'error' && <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />}
                  <div>
                    <p className="text-white text-sm">{alert.message}</p>
                    <p className="text-xs text-neutral-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Settings className="w-4 h-4 text-green-400" />
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Quick Actions</h2>
            </div>
            <div className="rounded-2xl bg-neutral-900/40 border border-white/10 p-6 space-y-3">
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group text-left">
                <Users className="w-4 h-4 text-neutral-400 group-hover:text-green-400 transition-colors" />
                <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">Manage Users</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group text-left">
                <CreditCard className="w-4 h-4 text-neutral-400 group-hover:text-green-400 transition-colors" />
                <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">View Transactions</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group text-left">
                <BarChart3 className="w-4 h-4 text-neutral-400 group-hover:text-green-400 transition-colors" />
                <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">System Analytics</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group text-left">
                <Settings className="w-4 h-4 text-neutral-400 group-hover:text-green-400 transition-colors" />
                <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">API Settings</span>
              </button>
            </div>
          </div>

          {/* Usage Stats */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-4 h-4 text-green-400" />
              <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">API Usage</h2>
            </div>
            <div className="rounded-2xl bg-neutral-900/40 border border-white/10 p-6">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-400">OpenRouter</span>
                    <span className="text-sm text-green-400">78%</span>
                  </div>
                  <div className="h-2 rounded-full bg-neutral-800 overflow-hidden">
                    <div className="h-full w-[78%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-400">Eleven Labs</span>
                    <span className="text-sm text-yellow-400">92%</span>
                  </div>
                  <div className="h-2 rounded-full bg-neutral-800 overflow-hidden">
                    <div className="h-full w-[92%] bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-400">Kie.ai</span>
                    <span className="text-sm text-green-400">45%</span>
                  </div>
                  <div className="h-2 rounded-full bg-neutral-800 overflow-hidden">
                    <div className="h-full w-[45%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  )
}
