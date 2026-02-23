'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  CreditCard, 
  DollarSign, 
  Activity,
  Search,
  Trash2,
  Edit3,
  Plus,
  RefreshCw,
  Download,
  Filter,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

interface User {
  id: string
  email: string
  full_name: string
  credits: number
  plan: string
  created_at: string
  is_beta_user: boolean
}

interface CreditTransaction {
  id: string
  user_id: string
  user_email: string
  amount: number
  type: 'purchase' | 'usage' | 'refund' | 'bonus'
  description: string
  created_at: string
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [transactions, setTransactions] = useState<CreditTransaction[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [showUserModal, setShowUserModal] = useState(false)
  const [creditAmount, setCreditAmount] = useState('')
  const [activeTab, setActiveTab] = useState('users')
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCredits: 0,
    monthlyRevenue: 0,
    activeToday: 0
  })

  const supabase = createClient()

  useEffect(() => {
    fetchUsers()
    fetchTransactions()
    fetchStats()
  }, [])

  const fetchUsers = async () => {
    const { data } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setUsers(data)
  }

  const fetchTransactions = async () => {
    const { data } = await supabase
      .from('credit_transactions')
      .select('*, users(email)')
      .order('created_at', { ascending: false })
      .limit(100)
    if (data) {
      setTransactions(data.map(t => ({
        ...t,
        user_email: t.users?.email || 'Unknown'
      })))
    }
  }

  const fetchStats = async () => {
    // Fetch stats from database
    const { count: userCount } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
    
    const { data: credits } = await supabase
      .from('users')
      .select('credits')
    
    const totalCredits = credits?.reduce((sum, u) => sum + (u.credits || 0), 0) || 0
    
    setStats({
      totalUsers: userCount || 0,
      totalCredits,
      monthlyRevenue: 0,
      activeToday: 0
    })
  }

  const addCredits = async (userId: string, amount: number, description: string) => {
    // Update user credits
    const { data: user } = await supabase
      .from('users')
      .select('credits')
      .eq('id', userId)
      .single()
    
    const newCredits = (user?.credits || 0) + amount
    
    await supabase
      .from('users')
      .update({ credits: newCredits })
      .eq('id', userId)
    
    // Create transaction record
    await supabase
      .from('credit_transactions')
      .insert({
        user_id: userId,
        amount,
        type: amount > 0 ? 'bonus' : 'refund',
        description
      })
    
    fetchUsers()
    fetchTransactions()
    setShowUserModal(false)
    setCreditAmount('')
  }

  const deleteUser = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user? This cannot be undone.')) {
      await supabase.from('users').delete().eq('id', userId)
      await supabase.auth.admin.deleteUser(userId)
      fetchUsers()
    }
  }

  const filteredUsers = users.filter(u => 
    u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="bg-[#12121a] border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">VIROL Admin</h1>
              <p className="text-sm text-gray-500">Superuser Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-400">admin@virol.io</span>
            <button className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-[#12121a] border-r border-gray-800 min-h-screen">
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'users' ? 'bg-orange-500/20 text-orange-400' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-5 h-5" />
              Users
            </button>
            <button
              onClick={() => setActiveTab('credits')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'credits' ? 'bg-orange-500/20 text-orange-400' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              Credits & Transactions
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'analytics' ? 'bg-orange-500/20 text-orange-400' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <DollarSign className="w-5 h-5" />
              Revenue & Analytics
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Total Users</p>
              <p className="text-3xl font-bold text-white">{stats.totalUsers.toLocaleString()}</p>
            </div>
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Total Credits</p>
              <p className="text-3xl font-bold text-orange-400">{stats.totalCredits.toLocaleString()}</p>
            </div>
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Monthly Revenue</p>
              <p className="text-3xl font-bold text-green-400">${stats.monthlyRevenue.toLocaleString()}</p>
            </div>
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Active Today</p>
              <p className="text-3xl font-bold text-blue-400">{stats.activeToday}</p>
            </div>
          </div>

          {activeTab === 'users' && (
            <>
              {/* Search & Filter */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search users..."
                    className="w-full pl-12 pr-4 py-3 bg-[#12121a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-3 bg-[#12121a] border border-gray-800 rounded-xl text-gray-400 hover:text-white transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-4 py-3 bg-[#12121a] border border-gray-800 rounded-xl text-gray-400 hover:text-white transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>

              {/* Users Table */}
              <div className="bg-[#12121a] border border-gray-800 rounded-2xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-[#1a1a1a] border-b border-gray-800">
                    <tr>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">User</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Plan</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Credits</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Joined</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-800 last:border-0 hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-white font-medium">{user.full_name || 'N/A'}</p>
                            <p className="text-gray-500 text-sm">{user.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            user.plan === 'enterprise' ? 'bg-purple-500/20 text-purple-400' :
                            user.plan === 'pro' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-gray-700 text-gray-400'
                          }`}>
                            {user.plan || 'free'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-white">{user.credits?.toLocaleString() || 0}</p>
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {new Date(user.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedUser(user)
                                setShowUserModal(true)
                              }}
                              className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteUser(user.id)}
                              className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'credits' && (
            <>
              {/* Transactions Table */}
              <div className="bg-[#12121a] border border-gray-800 rounded-2xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-[#1a1a1a] border-b border-gray-800">
                    <tr>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Date</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">User</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Type</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Amount</th>
                      <th className="text-left px-6 py-4 text-gray-400 font-medium">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="border-b border-gray-800 last:border-0 hover:bg-white/5">
                        <td className="px-6 py-4 text-gray-400">
                          {new Date(tx.created_at).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-white">
                          {tx.user_email}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            tx.type === 'purchase' ? 'bg-green-500/20 text-green-400' :
                            tx.type === 'usage' ? 'bg-red-500/20 text-red-400' :
                            tx.type === 'refund' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {tx.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={tx.amount > 0 ? 'text-green-400' : 'text-red-400'}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {tx.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </main>
      </div>

      {/* User Modal */}
      {showUserModal && selectedUser && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#12121a] border border-gray-800 rounded-2xl p-6 w-full max-w-md"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Manage User</h2>
              <button onClick={() => setShowUserModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">User</p>
                <p className="text-white font-medium">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Current Credits</p>
                <p className="text-2xl font-bold text-orange-400">{selectedUser.credits || 0}</p>
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Add/Remove Credits</label>
                <input
                  type="number"
                  value={creditAmount}
                  onChange={(e) => setCreditAmount(e.target.value)}
                  placeholder="Enter amount (negative to remove)"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowUserModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => addCredits(selectedUser.id, parseInt(creditAmount), 'Admin adjustment')}
                  disabled={!creditAmount}
                  className="flex-1 px-4 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50"
                >
                  Update Credits
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
