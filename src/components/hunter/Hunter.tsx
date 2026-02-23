'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Crosshair, 
  Sparkles, 
  Target,
  Users,
  Mail,
  Linkedin,
  Twitter,
  Globe,
  Building2,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Search,
  Filter,
  Star,
  Zap
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface Lead {
  id: string
  name: string
  title: string
  company: string
  industry: string
  email: string
  linkedin: string
  twitter: string
  score: number
  intent: 'high' | 'medium' | 'low'
  lastActivity: string
  technologies: string[]
  companySize: string
  revenue: string
}

const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    title: 'VP of Marketing',
    company: 'TechFlow Solutions',
    industry: 'SaaS',
    email: 'sarah.chen@techflow.io',
    linkedin: 'linkedin.com/in/sarahchen',
    twitter: '@sarahchen',
    score: 95,
    intent: 'high',
    lastActivity: '2 hours ago',
    technologies: ['Salesforce', 'HubSpot', 'Marketo'],
    companySize: '200-500',
    revenue: '$10M-$50M',
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    title: 'CMO',
    company: 'GrowthLabs Inc',
    industry: 'Marketing Agency',
    email: 'm.rodriguez@growthlabs.com',
    linkedin: 'linkedin.com/in/mrodriguez',
    twitter: '@mrodriguez',
    score: 88,
    intent: 'high',
    lastActivity: '5 hours ago',
    technologies: ['Pardot', 'Google Analytics', 'Tableau'],
    companySize: '50-200',
    revenue: '$5M-$10M',
  },
  {
    id: '3',
    name: 'Emily Watson',
    title: 'Director of Demand Gen',
    company: 'CloudScale',
    industry: 'Cloud Infrastructure',
    email: 'emily@cloudscale.io',
    linkedin: 'linkedin.com/in/emilywatson',
    twitter: '@emilywatson',
    score: 82,
    intent: 'medium',
    lastActivity: '1 day ago',
    technologies: ['Salesforce', 'Outreach', 'ZoomInfo'],
    companySize: '500-1000',
    revenue: '$50M-$100M',
  },
]

const filters = [
  { id: 'industry', label: 'Industry', options: ['SaaS', 'Marketing Agency', 'E-commerce', 'Fintech'] },
  { id: 'companySize', label: 'Company Size', options: ['1-50', '50-200', '200-500', '500+'] },
  { id: 'intent', label: 'Intent Level', options: ['High', 'Medium', 'Low'] },
  { id: 'score', label: 'Lead Score', options: ['90+', '80-89', '70-79', '<70'] },
]

export function Hunter() {
  const [activeTab, setActiveTab] = useState<'search' | 'leads' | 'enrichment'>('search')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [leads, setLeads] = useState<Lead[]>(mockLeads)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [enrichedData, setEnrichedData] = useState<string>('')
  const [isEnriching, setIsEnriching] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    setIsSearching(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSearching(false)
  }

  const enrichLead = async (lead: Lead) => {
    setSelectedLead(lead)
    setIsEnriching(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setEnrichedData(`## ${lead.name} - Deep Profile Analysis

### Professional Background
${lead.name} is a seasoned ${lead.title} at ${lead.company}, a ${lead.industry} company generating ${lead.revenue} in annual revenue. With over 8 years of experience in B2B marketing, Sarah has led digital transformation initiatives that increased pipeline by 340%.

### Current Tech Stack
• ${lead.technologies.join('\n• ')}
• Looking to add AI-powered automation tools
• Budget cycle: Q1 2024

### Engagement Signals
✓ Visited pricing page 3 times this week
✓ Downloaded "AI Marketing Guide" whitepaper
✓ Attended webinar on marketing automation
✓ Active on LinkedIn discussing AI tools

### Recommended Outreach
Subject: "Quick question about ${lead.company}'s marketing stack"

Hi ${lead.name.split(' ')[0]},

I noticed ${lead.company} is using ${lead.technologies[0]} - impressive setup! Many ${lead.industry} companies like yours are layering AI on top to automate content creation and reduce manual work by 70%.

Worth a brief conversation?

Best,
[Your Name]`)
    
    setIsEnriching(false)
  }

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case 'high': return 'text-red-400 bg-red-400/10 border-red-400/30'
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'
      case 'low': return 'text-gray-400 bg-gray-400/10 border-gray-400/30'
      default: return 'text-gray-400'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400'
    if (score >= 80) return 'text-cyan-400'
    if (score >= 70) return 'text-yellow-400'
    return 'text-gray-400'
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Leads Found', value: '2,847', change: '+12%', icon: Target },
          { label: 'High Intent', value: '324', change: '+28%', icon: Zap },
          { label: 'Emails Verified', value: '94%', change: '+5%', icon: CheckCircle2 },
          { label: 'Response Rate', value: '23%', change: '+8%', icon: TrendingUp },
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

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-cyan-500/10">
        {[
          { id: 'search', label: 'Lead Search', icon: Search },
          { id: 'leads', label: 'My Leads', icon: Users },
          { id: 'enrichment', label: 'AI Enrichment', icon: Sparkles },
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
        {activeTab === 'search' && (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                  <Crosshair className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">AI Lead Hunter</h3>
                  <p className="text-sm text-gray-400">Find and qualify your ideal prospects</p>
                </div>
              </div>

              {/* Search Input */}
              <div className="flex gap-4 mb-6">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g., VP Marketing at SaaS companies using Salesforce"
                  className="input-cyber flex-1"
                />
                <GlowButton
                  onClick={handleSearch}
                  disabled={isSearching || !searchQuery.trim()}
                  variant="primary"
                >
                  {isSearching ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      Hunt Leads
                    </>
                  )}
                </GlowButton>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {filters.map((filter) => (
                  <div key={filter.id}>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      {filter.label}
                    </label>
                    <select className="input-cyber text-sm">
                      <option>All {filter.label}s</option>
                      {filter.options.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </NeonCard>

            {/* Search Results */}
            {leads.length > 0 && (
              <div className="mt-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">Found {leads.length} Leads</h3>
                {leads.map((lead) => (
                  <LeadCard 
                    key={lead.id} 
                    lead={lead} 
                    onEnrich={() => enrichLead(lead)}
                    getIntentColor={getIntentColor}
                    getScoreColor={getScoreColor}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'leads' && (
          <motion.div
            key="leads"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {leads.map((lead) => (
              <LeadCard 
                key={lead.id} 
                lead={lead}
                onEnrich={() => enrichLead(lead)}
                getIntentColor={getIntentColor}
                getScoreColor={getScoreColor}
              />
            ))}
          </motion.div>
        )}

        {activeTab === 'enrichment' && (
          <motion.div
            key="enrichment"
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
                  <h3 className="text-lg font-semibold text-white">AI Lead Enrichment</h3>
                  <p className="text-sm text-gray-400">Deep research on any prospect</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">LinkedIn URL</label>
                  <input type="text" placeholder="https://linkedin.com/in/..." className="input-cyber" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Company Website</label>
                  <input type="text" placeholder="https://company.com" className="input-cyber" />
                </div>
              </div>

              <GlowButton variant="secondary" size="lg" className="w-full">
                <Sparkles className="w-5 h-5" />
                Enrich Lead
              </GlowButton>
            </NeonCard>

            {enrichedData && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <NeonCard glowColor="green" className="h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Enriched Profile</h3>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-green-500/20 rounded-lg text-green-400">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-green-500/20 rounded-lg text-green-400">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-lg p-4 font-mono text-sm text-gray-300 whitespace-pre-wrap">
                    {enrichedData}
                  </div>
                </NeonCard>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

interface LeadCardProps {
  lead: Lead
  onEnrich: () => void
  getIntentColor: (intent: string) => string
  getScoreColor: (score: number) => string
}

function LeadCard({ lead, onEnrich, getIntentColor, getScoreColor }: LeadCardProps) {
  return (
    <NeonCard glowColor="cyan" className="group">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            {lead.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h4 className="text-lg font-semibold text-white">{lead.name}</h4>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getIntentColor(lead.intent)}`}>
                {lead.intent} intent
              </span>
            </div>
            <p className="text-sm text-gray-400">{lead.title} at {lead.company}</p>
            <div className="flex items-center gap-4 mt-3 text-sm">
              <span className="flex items-center gap-1 text-gray-500">
                <Building2 className="w-4 h-4" />
                {lead.industry}
              </span>
              <span className="flex items-center gap-1 text-gray-500">
                <Users className="w-4 h-4" />
                {lead.companySize} employees
              </span>
              <span className="flex items-center gap-1 text-gray-500">
                <Briefcase className="w-4 h-4" />
                {lead.revenue}
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className={`text-3xl font-bold ${getScoreColor(lead.score)}`}>
            {lead.score}
          </div>
          <p className="text-xs text-gray-500">Lead Score</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-cyan-500/10">
        <div className="flex items-center gap-3">
          <a href={`mailto:${lead.email}`} className="flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300">
            <Mail className="w-4 h-4" />
            {lead.email}
          </a>
          <span className="text-gray-600">|</span>
          <span className="text-sm text-gray-500">Active {lead.lastActivity}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-cyan-500/10 rounded-lg text-cyan-400">
            <Linkedin className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-cyan-500/10 rounded-lg text-cyan-400">
            <Twitter className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-cyan-500/10 rounded-lg text-cyan-400">
            <Globe className="w-4 h-4" />
          </button>
          <GlowButton variant="secondary" size="sm" onClick={onEnrich}>
            <Sparkles className="w-4 h-4" />
            Enrich
          </GlowButton>
        </div>
      </div>
    </NeonCard>
  )
}