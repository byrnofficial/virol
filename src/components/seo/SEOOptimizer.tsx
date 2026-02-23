'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Sparkles, 
  BarChart3,
  AlertCircle,
  CheckCircle2,
  Target,
  TrendingUp,
  Loader2,
  Copy,
  Check
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface SEOAnalysis {
  score: number
  readability: number
  keywordDensity: { [key: string]: number }
  suggestions: string[]
  competitors: { keyword: string; difficulty: number; volume: number }[]
}

export function SEOOptimizer() {
  const [content, setContent] = useState('')
  const [keywords, setKeywords] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<SEOAnalysis | null>(null)
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const analyzeContent = async () => {
    if (!content.trim()) return
    
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const mockAnalysis: SEOAnalysis = {
      score: 78,
      readability: 65,
      keywordDensity: {
        'AI marketing': 2.3,
        'automation': 1.8,
        'content creation': 1.5,
      },
      suggestions: [
        'Add more headings (H2, H3) to improve structure',
        'Include target keyword in the first 100 words',
        'Add internal links to related content',
        'Increase word count to 1500+ for better ranking',
        'Add alt text to images',
      ],
      competitors: [
        { keyword: 'AI marketing tools', difficulty: 45, volume: 5400 },
        { keyword: 'marketing automation', difficulty: 62, volume: 12100 },
        { keyword: 'AI content creation', difficulty: 38, volume: 3200 },
      ],
    }
    
    setAnalysis(mockAnalysis)
    setIsAnalyzing(false)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <NeonCard glowColor="cyan">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
              <Search className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Content Analyzer</h3>
              <p className="text-sm text-gray-400">Optimize for search engines</p>
            </div>
          </div>

          {/* Keywords Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Target Keywords (comma separated)
            </label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g., AI marketing, automation, content creation"
              className="input-cyber"
            />
          </div>

          {/* Content Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Your Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your blog post or article here..."
              className="input-cyber min-h-[300px] resize-none"
            />
          </div>

          <GlowButton
            onClick={analyzeContent}
            disabled={isAnalyzing || !content.trim()}
            variant="primary"
            size="lg"
            className="w-full"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze SEO
              </>
            )}
          </GlowButton>
        </NeonCard>

        {/* Results Panel */}
        <AnimatePresence>
          {analysis && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {/* Score Card */}
              <NeonCard glowColor="purple">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">SEO Score</h3>
                    <p className="text-sm text-gray-400">Overall optimization</p>
                  </div>
                  <div className={`text-5xl font-bold ${getScoreColor(analysis.score)}`}>
                    {analysis.score}
                  </div>
                </div>
                <div className="mt-4 w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${analysis.score}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full rounded-full ${
                      analysis.score >= 80 ? 'bg-green-500' :
                      analysis.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                  />
                </div>
              </NeonCard>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#12121a]/80 rounded-xl border border-cyan-500/10 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-gray-400">Readability</span>
                  </div>
                  <div className={`text-2xl font-bold ${getScoreColor(analysis.readability)}`}>
                    {analysis.readability}/100
                  </div>
                </div>
                <div className="bg-[#12121a]/80 rounded-xl border border-cyan-500/10 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-gray-400">Word Count</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {content.split(' ').length}
                  </div>
                </div>
              </div>

              {/* Keyword Density */}
              <NeonCard glowColor="blue">
                <h3 className="text-lg font-semibold text-white mb-4">Keyword Density</h3>
                <div className="space-y-3">
                  {Object.entries(analysis.keywordDensity).map(([keyword, density]) => (
                    <div key={keyword}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-400">{keyword}</span>
                        <span className="text-sm text-cyan-400">{density}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(density / 5) * 100}%` }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </NeonCard>

              {/* Suggestions */}
              <NeonCard glowColor="pink">
                <h3 className="text-lg font-semibold text-white mb-4">Improvements</h3>
                <ul className="space-y-2">
                  {analysis.suggestions.map((suggestion, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-2 text-sm text-gray-400"
                    >
                      <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                      {suggestion}
                    </motion.li>
                  ))}
                </ul>
              </NeonCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Competitor Analysis */}
      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <NeonCard glowColor="green">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <h3 className="text-lg font-semibold text-white">Competitor Keywords</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {analysis.competitors.map((comp, index) => (
                <div key={index} className="bg-[#0a0a0f] rounded-lg p-4">
                  <h4 className="font-medium text-white mb-3">{comp.keyword}</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Difficulty</span>
                      <span className={`font-medium ${
                        comp.difficulty > 50 ? 'text-red-400' : 'text-green-400'
                      }`}>
                        {comp.difficulty}/100
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Volume</span>
                      <span className="text-cyan-400 font-medium">
                        {comp.volume.toLocaleString()}/mo
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </NeonCard>
        </motion.div>
      )}
    </div>
  )
}