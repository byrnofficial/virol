'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Sparkles, 
  TrendingUp,
  Users,
  Target,
  AlertTriangle,
  Lightbulb,
  Globe,
  BarChart3,
  Loader2,
  ArrowUpRight
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface ResearchResult {
  query: string
  marketSize: string
  growth: string
  trends: string[]
  competitors: { name: string; strength: string; weakness: string }[]
  opportunities: string[]
  risks: string[]
}

export function MarketResearch() {
  const [query, setQuery] = useState('')
  const [isResearching, setIsResearching] = useState(false)
  const [result, setResult] = useState<ResearchResult | null>(null)

  const conductResearch = async () => {
    if (!query.trim()) return
    
    setIsResearching(true)
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const mockResult: ResearchResult = {
      query,
      marketSize: '$47.5B',
      growth: '+23.5%',
      trends: [
        'AI-powered personalization becoming standard',
        'Video content dominating social platforms',
        'Micro-influencers gaining more trust',
        'Privacy-first marketing strategies emerging',
      ],
      competitors: [
        { name: 'HubSpot', strength: 'All-in-one platform', weakness: 'Expensive for small teams' },
        { name: 'Hootsuite', strength: 'Social scheduling', weakness: 'Limited AI features' },
        { name: 'Jasper', strength: 'AI writing', weakness: 'No video capabilities' },
      ],
      opportunities: [
        'SMB market underserved by current solutions',
        'Integration gap between video and text content',
        'Rising demand for AI-generated B-roll',
      ],
      risks: [
        'Large players may add AI features quickly',
        'Economic downturn could reduce marketing spend',
        'AI content saturation may reduce effectiveness',
      ],
    }
    
    setResult(mockResult)
    setIsResearching(false)
  }

  return (
    <div className="space-y-6">
      {/* Search Panel */}
      <NeonCard glowColor="cyan">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
            <Search className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">AI Market Research</h3>
            <p className="text-sm text-gray-400">Analyze markets, competitors, and trends</p>
          </div>
        </div>

        <div className="flex gap-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., AI marketing tools market analysis"
            className="input-cyber flex-1"
          />
          <GlowButton
            onClick={conductResearch}
            disabled={isResearching || !query.trim()}
            variant="primary"
          >
            {isResearching ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Research
              </>
            )}
          </GlowButton>
        </div>

        {/* Quick Searches */}
        <div className="flex flex-wrap gap-2 mt-4">
          {[
            'AI content creation trends',
            'Social media marketing 2024',
            'Video editing software market',
            'Marketing automation growth',
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setQuery(suggestion)}
              className="px-3 py-1.5 text-sm bg-[#0a0a0f] border border-cyan-500/20 rounded-lg text-gray-400 hover:border-cyan-500/50 hover:text-white transition-all"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </NeonCard>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Market Size', value: result.marketSize, icon: Globe },
                { label: 'Growth Rate', value: result.growth, icon: TrendingUp },
                { label: 'Key Players', value: '150+', icon: Users },
                { label: 'Trends', value: result.trends.length.toString(), icon: BarChart3 },
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <metric.icon className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs text-gray-400">{metric.label}</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{metric.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Trends */}
              <NeonCard glowColor="purple">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">Key Trends</h3>
                </div>
                <ul className="space-y-3">
                  {result.trends.map((trend, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {index + 1}
                      </span>
                      {trend}
                    </motion.li>
                  ))}
                </ul>
              </NeonCard>

              {/* Competitors */}
              <NeonCard glowColor="pink">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-pink-400" />
                  <h3 className="text-lg font-semibold text-white">Competitor Analysis</h3>
                </div>
                <div className="space-y-4">
                  {result.competitors.map((comp, index) => (
                    <div key={index} className="bg-[#0a0a0f] rounded-lg p-3">
                      <h4 className="font-medium text-white mb-2">{comp.name}</h4>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-green-400">Strength:</span>
                          <span className="text-gray-400 ml-1">{comp.strength}</span>
                        </div>
                        <div>
                          <span className="text-red-400">Weakness:</span>
                          <span className="text-gray-400 ml-1">{comp.weakness}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </NeonCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Opportunities */}
              <NeonCard glowColor="green">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-green-400" />
                  <h3 className="text-lg font-semibold text-white">Opportunities</h3>
                </div>
                <ul className="space-y-2">
                  {result.opportunities.map((opp, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                      <ArrowUpRight className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      {opp}
                    </li>
                  ))}
                </ul>
              </NeonCard>

              {/* Risks */}
              <NeonCard glowColor="cyan">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  <h3 className="text-lg font-semibold text-white">Risk Factors</h3>
                </div>
                <ul className="space-y-2">
                  {result.risks.map((risk, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                      <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                      {risk}
                    </li>
                  ))}
                </ul>
              </NeonCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}