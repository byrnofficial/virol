'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileText,
  Wand2,
  Clock,
  Users,
  Copy,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Play,
  AlertCircle
} from 'lucide-react'
import Link from 'next/link'
import { useCredits } from '@/hooks/useCredits'

const scriptTypes = [
  { id: 'educational', name: 'Educational', description: 'Teach something valuable' },
  { id: 'storytelling', name: 'Storytelling', description: 'Share a compelling story' },
  { id: 'listicle', name: 'Listicle', description: 'Top 5, 3 tips, etc.' },
  { id: 'reaction', name: 'Reaction', description: 'React to trends/news' },
  { id: 'tutorial', name: 'Tutorial', description: 'Step-by-step guide' },
  { id: 'motivational', name: 'Motivational', description: 'Inspire and uplift' }
]

const durations = [
  { value: 30, label: '30s', words: '~75 words' },
  { value: 45, label: '45s', words: '~110 words' },
  { value: 60, label: '60s', words: '~150 words' }
]

const CREDIT_COST = 20

export default function ScriptWriterPage() {
  const [topic, setTopic] = useState('')
  const [scriptType, setScriptType] = useState('educational')
  const [duration, setDuration] = useState(45)
  const [targetAudience, setTargetAudience] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [script, setScript] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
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
    const deducted = await deductCredits(CREDIT_COST, 'Script Writer')
    if (!deducted) {
      setError('Failed to deduct credits. Please try again.')
      setIsGenerating(false)
      return
    }
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000))
    setScript(`[HOOK - 0-3 seconds]\n"What if I told you that ${topic} could change everything you know about success?"\n\n[PROBLEM - 3-10 seconds]\nMost people struggle with ${topic} because they're doing it wrong. They waste hours, get frustrated, and give up.\n\n[SOLUTION - 10-30 seconds]\nHere's the secret: Focus on one thing at a time. Break it down. Master the basics before moving on.\n\n[PROOF - 30-40 seconds]\nI used this exact method and saw results in just 7 days. My productivity doubled.\n\n[CTA - 40-45 seconds]\nTry it today. Drop a 🔥 if you're ready to level up!`)
    setIsGenerating(false)
  }

  const copyToClipboard = () => {
    if (script) {
      navigator.clipboard.writeText(script)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link href="/app" className="text-gray-500 hover:text-white text-sm mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">AI Script Writer</h1>
          <p className="text-gray-400">Generate viral-ready scripts for your shorts</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="space-y-4">
            {/* Topic */}
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-5">
              <label className="block text-white font-medium mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-orange-400" />
                What is your video about?
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Morning productivity routine"
                className="w-full p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none"
              />
            </div>

            {/* Script Type */}
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-5">
              <label className="block text-white font-medium mb-3">Script Type</label>
              <div className="grid grid-cols-2 gap-2">
                {scriptTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setScriptType(type.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      scriptType === type.id
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <p className="text-white text-sm font-medium">{type.name}</p>
                    <p className="text-gray-500 text-xs">{type.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-5">
              <label className="block text-white font-medium mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-400" />
                Video Duration
              </label>
              <div className="flex gap-3">
                {durations.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setDuration(d.value)}
                    className={`flex-1 p-3 rounded-xl border transition-all ${
                      duration === d.value
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <p className="text-white font-medium">{d.label}</p>
                    <p className="text-gray-500 text-xs">{d.words}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Target Audience */}
            <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-5">
              <label className="block text-white font-medium mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-400" />
                Target Audience (optional)
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g., Working professionals aged 25-35"
                className="w-full p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-400 font-medium text-sm">{error}</p>
                  <Link href="/app/settings?tab=billing" className="text-orange-400 text-sm hover:underline">
                    Get more credits →
                  </Link>
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={!topic.trim() || isGenerating}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Writing your script...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Script ({CREDIT_COST} credits)
                </>
              )}
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-medium flex items-center gap-2">
                <FileText className="w-5 h-5 text-orange-400" />
                Generated Script
              </h3>
              {script && (
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 px-3 py-1.5 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors text-sm"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              )}
            </div>

            {script ? (
              <div className="bg-[#0a0a0a] rounded-xl p-5 border border-gray-800">
                <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed">
                  {script}
                </pre>
              </div>
            ) : (
              <div className="h-96 flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-800 rounded-xl">
                <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center mb-4">
                  <Play className="w-8 h-8 text-orange-400" />
                </div>
                <p className="text-gray-500">Your script will appear here</p>
                <p className="text-gray-600 text-sm mt-1">Fill in the details and click generate</p>
              </div>
            )}

            {/* Tips */}
            <div className="mt-4 p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
              <h4 className="text-purple-400 font-medium text-sm mb-2">🎬 Script Tips</h4>
              <ul className="text-gray-400 text-xs space-y-1">
                <li>• Hook viewers in the first 3 seconds</li>
                <li>• Speak directly to "you" for engagement</li>
                <li>• Include a clear call-to-action at the end</li>
                <li>• Keep sentences short and punchy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
