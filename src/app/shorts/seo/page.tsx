'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Type,
  Search,
  TrendingUp,
  Copy,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Hash,
  AlertCircle
} from 'lucide-react'
import Link from 'next/link'
import { useCredits } from '@/hooks/useCredits'

const CREDIT_COST = 15

export default function SEOPage() {
  const [topic, setTopic] = useState('')
  const [keywords, setKeywords] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<{
    titles: string[]
    description: string
    tags: string[]
  } | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { hasEnoughCredits, deductCredits } = useCredits()

  const handleGenerate = async () => {
    if (!topic.trim()) return

    if (!hasEnoughCredits(CREDIT_COST)) {
      setError('Insufficient credits. Please purchase more credits to continue.')
      return
    }

    setIsGenerating(true)
    setError(null)

    // Deduct credits first
    const deducted = await deductCredits(CREDIT_COST, 'SEO Generator')
    if (!deducted) {
      setError('Failed to deduct credits. Please try again.')
      setIsGenerating(false)
      return
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500))
    setResults({
      titles: [
        `${topic} - This Changed Everything! 🔥`,
        `I Tried ${topic} for 30 Days (Shocking Results)`,
        `${topic}: The Truth Nobody Talks About`,
        `How I Mastered ${topic} in 24 Hours`,
        `${topic} Hack That Will Blow Your Mind 🤯`
      ],
      description: `Discover the secrets of ${topic} in this comprehensive guide. Learn proven strategies, expert tips, and actionable insights that will transform your approach. Don't miss out on these game-changing techniques!`,
      tags: [topic.toLowerCase(), 'tutorial', 'guide', 'tips', 'how to', 'viral', 'trending', 'shorts', 'youtube', 'growth']
    })
    setIsGenerating(false)
  }

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link href="/app" className="text-gray-500 hover:text-white text-sm mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Title & SEO Generator</h1>
          <p className="text-gray-400">Create optimized titles, descriptions, and tags for maximum reach</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
              <label className="block text-white font-medium mb-3 flex items-center gap-2">
                <Type className="w-4 h-4 text-orange-400" />
                Video Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Productivity Hacks"
                className="w-full p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none mb-4"
              />
              
              <label className="block text-white font-medium mb-3 flex items-center gap-2">
                <Hash className="w-4 h-4 text-orange-400" />
                Target Keywords (optional)
              </label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g., productivity, time management"
                className="w-full p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none"
              />

              {/* Error Message */}
              {error && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-400 text-sm">{error}</p>
                    <Link href="/app/settings?tab=billing" className="text-orange-400 text-xs hover:underline">
                      Get more credits →
                    </Link>
                  </div>
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={!topic.trim() || isGenerating}
                className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate SEO ({CREDIT_COST} credits)
                  </>
                )}
              </button>
            </div>

            {/* Tips Card */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
              <h4 className="text-blue-400 font-medium mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                SEO Best Practices
              </h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  Keep titles under 60 characters
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  Front-load important keywords
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  Use power words and emojis
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  Include numbers when possible
                </li>
              </ul>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-3">
            {results ? (
              <div className="space-y-4">
                {/* Generated Titles */}
                <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
                  <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                    <Search className="w-5 h-5 text-orange-400" />
                    Optimized Titles
                  </h3>
                  <div className="space-y-3">
                    {results.titles.map((title, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-xl border border-gray-800 hover:border-orange-500/30 transition-colors group">
                        <span className="text-gray-300 flex-1 pr-4">{title}</span>
                        <button
                          onClick={() => copyToClipboard(title, `title-${i}`)}
                          className="p-2 text-gray-500 hover:text-orange-400 transition-colors"
                        >
                          {copied === `title-${i}` ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-medium flex items-center gap-2">
                      <Type className="w-5 h-5 text-orange-400" />
                      SEO Description
                    </h3>
                    <button
                      onClick={() => copyToClipboard(results.description, 'desc')}
                      className="text-gray-500 hover:text-orange-400 transition-colors flex items-center gap-1 text-sm"
                    >
                      {copied === 'desc' ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      {copied === 'desc' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{results.description}</p>
                </div>

                {/* Tags */}
                <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-medium flex items-center gap-2">
                      <Hash className="w-5 h-5 text-orange-400" />
                      Recommended Tags
                    </h3>
                    <button
                      onClick={() => copyToClipboard(results.tags.join(', '), 'tags')}
                      className="text-gray-500 hover:text-orange-400 transition-colors flex items-center gap-1 text-sm"
                    >
                      {copied === 'tags' ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      {copied === 'tags' ? 'Copied!' : 'Copy All'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {results.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full text-sm border border-orange-500/20">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full bg-[#12121a] border border-gray-800 rounded-2xl p-12 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mb-4">
                  <Search className="w-10 h-10 text-orange-400" />
                </div>
                <h3 className="text-white font-medium mb-2">Ready to Optimize</h3>
                <p className="text-gray-400 text-sm max-w-sm">
                  Enter your video topic and we'll generate SEO-optimized titles, descriptions, and tags to help your content get discovered
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
