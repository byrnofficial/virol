'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mail, 
  Sparkles, 
  Send,
  Users,
  BarChart3,
  Clock,
  Plus,
  Trash2,
  Edit3,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface EmailCampaign {
  id: string
  name: string
  subject: string
  status: 'draft' | 'scheduled' | 'sent'
  recipients: number
  openRate: number
  clickRate: number
  scheduledFor?: string
}

const mockCampaigns: EmailCampaign[] = [
  {
    id: '1',
    name: 'Welcome Series',
    subject: 'Welcome to NEXUS AI - Your marketing revolution starts now',
    status: 'sent',
    recipients: 2450,
    openRate: 42,
    clickRate: 18,
  },
  {
    id: '2',
    name: 'Product Update',
    subject: 'New: AI Video Clipping is now live! 🎬',
    status: 'scheduled',
    recipients: 3200,
    openRate: 0,
    clickRate: 0,
    scheduledFor: '2024-01-15T10:00:00',
  },
]

export function EmailAutomation() {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'create' | 'automation'>('campaigns')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedEmail, setGeneratedEmail] = useState('')

  const generateEmail = async () => {
    setIsGenerating(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setGeneratedEmail(`Subject: Unlock the Power of AI Marketing

Hi [First Name],

Imagine having a marketing team that works 24/7, never gets tired, and delivers results that exceed your expectations.

That's exactly what NEXUS AI brings to your business.

🚀 What you can achieve:
• 10x faster content creation
• Automated social media management
• AI-optimized ad campaigns
• Real-time analytics and insights

Our users are seeing an average of 340% ROI within the first 3 months.

Ready to transform your marketing?

[Get Started Now]

Best regards,
The NEXUS AI Team

P.S. Use code WELCOME20 for 20% off your first month.`)
    
    setIsGenerating(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'text-green-400 bg-green-400/10 border-green-400/30'
      case 'scheduled': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30'
      case 'draft': return 'text-gray-400 bg-gray-400/10 border-gray-400/30'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Subscribers', value: '12.4K', icon: Users },
          { label: 'Avg. Open Rate', value: '38%', icon: Mail },
          { label: 'Avg. Click Rate', value: '12%', icon: BarChart3 },
          { label: 'Campaigns Sent', value: '48', icon: Send },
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
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-cyan-500/10">
        {[
          { id: 'campaigns', label: 'Campaigns', icon: Mail },
          { id: 'create', label: 'Create', icon: Sparkles },
          { id: 'automation', label: 'Automation', icon: Clock },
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
            {mockCampaigns.map((campaign) => (
              <NeonCard key={campaign.id} glowColor="cyan">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{campaign.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(campaign.status)}`}>
                        {campaign.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{campaign.subject}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">{campaign.recipients.toLocaleString()} recipients</span>
                      {campaign.scheduledFor && (
                        <span className="text-cyan-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(campaign.scheduledFor).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {campaign.status === 'sent' && (
                    <div className="flex gap-6 text-right">
                      <div>
                        <p className="text-2xl font-bold text-cyan-400">{campaign.openRate}%</p>
                        <p className="text-xs text-gray-400">Open Rate</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-400">{campaign.clickRate}%</p>
                        <p className="text-xs text-gray-400">Click Rate</p>
                      </div>
                    </div>
                  )}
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
                  <h3 className="text-lg font-semibold text-white">AI Email Writer</h3>
                  <p className="text-sm text-gray-400">Generate engaging email campaigns</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Campaign Goal</label>
                  <select className="input-cyber">
                    <option>Product announcement</option>
                    <option>Newsletter</option>
                    <option>Promotional offer</option>
                    <option>Welcome series</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Target Audience</label>
                  <input type="text" placeholder="e.g., Small business owners" className="input-cyber" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Key Message</label>
                  <textarea 
                    placeholder="What do you want to communicate?" 
                    className="input-cyber min-h-[100px] resize-none"
                  />
                </div>
              </div>

              <GlowButton
                onClick={generateEmail}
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
                    Generate Email
                  </>
                )}
              </GlowButton>
            </NeonCard>

            {generatedEmail && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <NeonCard glowColor="green" className="h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Preview</h3>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-green-500/20 rounded-lg text-green-400">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-green-500/20 rounded-lg text-green-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-[#0a0a0f] rounded-lg p-4 font-mono text-sm text-gray-300 whitespace-pre-wrap">
                    {generatedEmail}
                  </div>

                  <div className="mt-4 flex gap-3">
                    <GlowButton variant="primary" size="sm" className="flex-1">
                      <Send className="w-4 h-4" />
                      Send Test
                    </GlowButton>
                    <GlowButton variant="secondary" size="sm" className="flex-1">
                      <Clock className="w-4 h-4" />
                      Schedule
                    </GlowButton>
                  </div>
                </NeonCard>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'automation' && (
          <motion.div
            key="automation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">Email Automation Flows</h3>
              </div>

              <div className="space-y-4">
                {[
                  { name: 'Welcome Series', trigger: 'New subscriber', emails: 5, status: 'active' },
                  { name: 'Abandoned Cart', trigger: 'Cart abandoned', emails: 3, status: 'active' },
                  { name: 'Re-engagement', trigger: 'Inactive 30 days', emails: 4, status: 'paused' },
                ].map((flow, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-lg">
                    <div>
                      <h4 className="font-medium text-white">{flow.name}</h4>
                      <p className="text-sm text-gray-400">Trigger: {flow.trigger} • {flow.emails} emails</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        flow.status === 'active' ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-gray-400/10'
                      }`}>
                        {flow.status}
                      </span>
                      <button className="p-2 hover:bg-cyan-500/10 rounded-lg text-cyan-400">
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <GlowButton variant="primary" size="md" className="mt-6 w-full">
                <Plus className="w-4 h-4" />
                Create New Flow
              </GlowButton>
            </NeonCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}