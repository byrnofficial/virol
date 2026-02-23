'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Target, 
  Sparkles, 
  TrendingUp,
  DollarSign,
  Users,
  MousePointer,
  BarChart3,
  Plus,
  Copy,
  Check,
  Loader2,
  Facebook,
  Globe
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface AdCampaign {
  id: string
  name: string
  platform: string
  status: 'active' | 'paused' | 'ended'
  budget: number
  spent: number
  impressions: number
  clicks: number
  conversions: number
  ctr: number
  cpc: number
}

const mockCampaigns: AdCampaign[] = [
  {
    id: '1',
    name: 'AI Marketing Launch',
    platform: 'Meta',
    status: 'active',
    budget: 5000,
    spent: 3240,
    impressions: 125000,
    clicks: 3750,
    conversions: 180,
    ctr: 3.0,
    cpc: 0.86,
  },
  {
    id: '2',
    name: 'Content Creator Promo',
    platform: 'Google',
    status: 'active',
    budget: 3000,
    spent: 1890,
    impressions: 89000,
    clicks: 2670,
    conversions: 95,
    ctr: 3.0,
    cpc: 0.71,
  },
]

export function AdManager() {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'create' | 'analytics'>('campaigns')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedAds, setGeneratedAds] = useState<string[]>([])
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const generateAds = async () => {
    setIsGenerating(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setGeneratedAds([
      '🚀 Transform your marketing with AI. Get 10x more content in half the time. Start free trial →',
      'Stop struggling with content creation. Our AI writes, designs, and schedules everything for you.',
      'The marketing team of the future is here. AI-powered. Human-approved. Try NEXUS today.',
    ])
    setIsGenerating(false)
  }

  const copyAd = (ad: string, index: number) => {
    navigator.clipboard.writeText(ad)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/10 border-green-400/30'
      case 'paused': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'
      case 'ended': return 'text-gray-400 bg-gray-400/10 border-gray-400/30'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-cyan-500/10">
        {[
          { id: 'campaigns', label: 'Campaigns', icon: Target },
          { id: 'create', label: 'Create Ads', icon: Sparkles },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`
              flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2
              ${activeTab === tab.id
                ? 'text-cyan-400 border-cyan-400'
                : 'text-gray-400 border-transparent hover:text-white'
              }
            `}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'campaigns' && (
          <motion.div
            key="campaigns"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Spend', value: '$5,130', change: '+12%', icon: DollarSign },
                { label: 'Impressions', value: '214K', change: '+28%', icon: Users },
                { label: 'CTR', value: '3.0%', change: '+0.5%', icon: MousePointer },
                { label: 'Conversions', value: '275', change: '+45%', icon: TrendingUp },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400">{stat.label}</span>
                    <stat.icon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-green-400">{stat.change}</div>
                </motion.div>
              ))}
            </div>

            {/* Campaigns List */}
            {mockCampaigns.map((campaign) => (
              <NeonCard key={campaign.id} glowColor="cyan">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{campaign.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(campaign.status)}`}>
                        {campaign.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{campaign.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-white">${campaign.spent.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">of ${campaign.budget.toLocaleString()}</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-cyan-500/10">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Impressions</p>
                    <p className="text-lg font-semibold text-white">{(campaign.impressions / 1000).toFixed(1)}K</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Clicks</p>
                    <p className="text-lg font-semibold text-white">{campaign.clicks.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">CTR</p>
                    <p className="text-lg font-semibold text-cyan-400">{campaign.ctr}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">CPC</p>
                    <p className="text-lg font-semibold text-green-400">${campaign.cpc}</p>
                  </div>
                </div>
              </NeonCard>
            ))}
          </motion.div>
        )}

        {activeTab === 'create' && (
          <motion.div
            key="create"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <NeonCard glowColor="purple">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-600/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">AI Ad Generator</h3>
                  <p className="text-sm text-gray-400">Create high-converting ad copy</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Product/Service</label>
                  <input type="text" placeholder="e.g., AI Marketing Platform" className="input-cyber" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Target Audience</label>
                  <input type="text" placeholder="e.g., Small business owners" className="input-cyber" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Key Benefit</label>
                  <input type="text" placeholder="e.g., Save 10 hours per week" className="input-cyber" />
                </div>
              </div>

              <GlowButton
                onClick={generateAds}
                disabled={isGenerating}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Ad Variations
                  </>
                )}
              </GlowButton>
            </NeonCard>

            {generatedAds.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-white">Generated Variations</h3>
                {generatedAds.map((ad, index) => (
                  <div
                    key={index}
                    className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-purple-500/20 p-4"
                  >
                    <p className="text-gray-300 mb-4">{ad}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Variation {index + 1}</span>
                      <button
                        onClick={() => copyAd(ad, index)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 border border-purple-500/30 rounded-lg text-purple-400 hover:bg-purple-500/20 transition-colors"
                      >
                        {copiedIndex === index ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'analytics' && (
          <motion.div
            key="analytics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <NeonCard glowColor="green">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-5 h-5 text-green-400" />
                <h3 className="text-lg font-semibold text-white">Performance Overview</h3>
              </div>
              
              <div className="h-64 flex items-end justify-between gap-2">
                {Array.from({ length: 14 }).map((_, i) => {
                  const height = 20 + Math.random() * 80
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: i * 0.05 }}
                        className="w-full bg-gradient-to-t from-green-500/50 to-green-400/20 rounded-t-lg"
                      />
                    </div>
                  )
                })}
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                <div>
                  <p className="text-2xl font-bold text-white">$1.24</p>
                  <p className="text-sm text-gray-400">Avg. CPA</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">4.2%</p>
                  <p className="text-sm text-gray-400">Conversion Rate</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">2.8x</p>
                  <p className="text-sm text-gray-400">ROAS</p>
                </div>
              </div>
            </NeonCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}