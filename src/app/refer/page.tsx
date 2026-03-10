'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Gift, 
  Copy, 
  Users, 
  DollarSign,
  Share2,
  Twitter,
  Linkedin,
  Mail,
  Check,
  Trophy
} from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function ReferEarnPage() {
  const [copied, setCopied] = useState(false)
  const referralLink = 'https://nexus.ai/ref/USER123'

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const stats = [
    { label: 'Referrals Made', value: '12', icon: Users, color: 'text-blue-400' },
    { label: 'Credits Earned', value: '$340', icon: DollarSign, color: 'text-green-400' },
    { label: 'Next Reward', value: '$100', icon: Gift, color: 'text-amber-400' },
  ]

  const tiers = [
    { referrals: 1, reward: '$20', name: 'Starter', current: true },
    { referrals: 5, reward: '$100', name: 'Bronze', current: false },
    { referrals: 10, reward: '$250', name: 'Silver', current: false },
    { referrals: 25, reward: '$750', name: 'Gold', current: false },
    { referrals: 50, reward: '$2,000', name: 'Platinum', current: false },
  ]

  const referrals = [
    { name: 'Alex Chen', date: 'Feb 20, 2026', status: 'Active', reward: '$20' },
    { name: 'Sarah Johnson', date: 'Feb 18, 2026', status: 'Active', reward: '$20' },
    { name: 'Mike Smith', date: 'Feb 15, 2026', status: 'Pending', reward: '$0' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <div className="ml-[280px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center">
                <Gift className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Refer & Earn</h1>
                <p className="text-gray-400">Share NEXUS AI and earn credits</p>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            {stats.map((stat, i) => (
              <NeonCard key={i} glowColor="orange" hoverEffect={true}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                </div>
              </NeonCard>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Referral Link */}
            <div className="lg:col-span-2">
              <NeonCard glowColor="orange">
                <div className="flex items-center gap-3 mb-6">
                  <Share2 className="w-6 h-6 text-orange-400" />
                  <h2 className="text-xl font-semibold text-white">Your Referral Link</h2>
                </div>

                <div className="bg-[#1a1a1a] rounded-xl p-4 mb-6 flex items-center gap-4">
                  <code className="flex-1 text-orange-400 font-mono text-sm truncate">
                    {referralLink}
                  </code>
                  <GlowButton variant="secondary" size="sm" onClick={copyToClipboard}>
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </GlowButton>
                </div>

                <p className="text-sm text-gray-400 mb-4">Share via</p>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] rounded-lg text-white hover:bg-[#1DA1F2]/20 hover:text-[#1DA1F2] transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                    Twitter
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] rounded-lg text-white hover:bg-[#0A66C2]/20 hover:text-[#0A66C2] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] rounded-lg text-white hover:bg-red-500/20 hover:text-red-400 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </motion.button>
                </div>
              </NeonCard>

              {/* Referral Tiers */}
              <NeonCard glowColor="amber" className="mt-6">
                <div className="flex items-center gap-3 mb-6">
                  <Trophy className="w-6 h-6 text-amber-400" />
                  <h2 className="text-xl font-semibold text-white">Reward Tiers</h2>
                </div>

                <div className="space-y-4">
                  {tiers.map((tier, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        tier.current 
                          ? 'bg-amber-500 text-black' 
                          : 'bg-[#1a1a1a] text-gray-500'
                      }`}>
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className={`font-medium ${tier.current ? 'text-white' : 'text-gray-400'}`}>
                            {tier.name}
                          </span>
                          <span className="text-amber-400 font-bold">{tier.reward}</span>
                        </div>
                        <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              tier.current ? 'bg-gradient-to-r from-amber-500 to-orange-500 w-[60%]' : 'bg-gray-700 w-0'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </NeonCard>
            </div>

            {/* Referral History */}
            <div>
              <NeonCard glowColor="green">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-6 h-6 text-green-400" />
                  <h2 className="text-xl font-semibold text-white">Referral History</h2>
                </div>

                <div className="space-y-4">
                  {referrals.map((ref, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl">
                      <div>
                        <p className="text-white font-medium">{ref.name}</p>
                        <p className="text-sm text-gray-500">{ref.date}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          ref.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                          {ref.status}
                        </span>
                        <p className="text-sm text-green-400 mt-1">{ref.reward}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <GlowButton variant="secondary" className="w-full mt-4">
                  View All Referrals
                </GlowButton>
              </NeonCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}