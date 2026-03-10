'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Twitter, Sparkles, Calendar, Clock, ChevronLeft, ChevronRight,
  Wand2, Save, Trash2, Edit3, Plus, CheckCircle2, AlertCircle,
  TrendingUp, Hash, MessageSquare, Zap, Download, Copy, ArrowLeft
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface ContentItem {
  id: string
  content: string
  scheduledDate: Date
  status: 'draft' | 'scheduled' | 'posted'
  hashtags: string[]
}

export default function XAutomationPage() {
  const [businessInput, setBusinessInput] = useState('')
  const [postingFrequency, setPostingFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily')
  const [postCount, setPostCount] = useState(7)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<ContentItem[]>([])
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null)
  const [editContent, setEditContent] = useState('')
  const [error, setError] = useState('')
  const [credits, setCredits] = useState(100)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    checkAuth()
    fetchCredits()
  }, [])

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      router.push('/login')
    }
  }

  const fetchCredits = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (session) {
      const { data } = await supabase
        .from('user_credits')
        .select('credits')
        .eq('user_id', session.user.id)
        .single()
      if (data) setCredits(data.credits)
    }
  }

  const getCreditCost = () => {
    switch (postingFrequency) {
      case 'daily': return postCount * 2
      case 'weekly': return postCount * 3
      case 'monthly': return postCount * 4
      default: return postCount * 2
    }
  }

  const generateContent = async () => {
    if (!businessInput.trim()) {
      setError('Please describe your business or idea')
      return
    }

    const cost = getCreditCost()
    if (credits < cost) {
      setError(`Not enough credits. Required: ${cost}, Available: ${credits}`)
      return
    }

    setIsGenerating(true)
    setError('')

    try {
      const response = await fetch('/api/generate-content-calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessInput,
          frequency: postingFrequency,
          postCount,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate content')
      }

      const data = await response.json()
      
      const newContent: ContentItem[] = data.posts.map((post: any, index: number) => ({
        id: `post-${Date.now()}-${index}`,
        content: post.content,
        scheduledDate: new Date(Date.now() + index * 24 * 60 * 60 * 1000),
        status: 'draft',
        hashtags: post.hashtags || [],
      }))

      setGeneratedContent(newContent)
      
      // Deduct credits
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        await supabase.rpc('deduct_credits', {
          p_user_id: session.user.id,
          p_amount: cost,
        })
      }
      
      setCredits(prev => prev - cost)
    } catch (err: any) {
      setError(err.message || 'Failed to generate content. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const updateContent = (id: string, newContent: string) => {
    setGeneratedContent(prev => prev.map(item => 
      item.id === id ? { ...item, content: newContent } : item
    ))
    setEditingItem(null)
  }

  const deleteContent = (id: string) => {
    setGeneratedContent(prev => prev.filter(item => item.id !== id))
  }

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0]
  }

  const getContentForDate = (date: Date) => {
    return generatedContent.filter(item => 
      formatDate(item.scheduledDate) === formatDate(date)
    )
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  return (
    <div className="text-white">
      {/* Back Button */}
      <div className="mb-6">
        <Link 
          href="/app"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
            <Twitter className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display">X Automation</h1>
            <p className="text-gray-400">AI-powered content calendar for Twitter/X</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Input */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 space-y-6"
        >
          {/* Credit Card */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-400">Available Credits</span>
              </div>
              <span className="text-2xl font-bold text-green-400">{credits}</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-green-400 transition-all"
                style={{ width: `${Math.min((credits / 500) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Generation Form */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-green-400" />
              Generate Content
            </h2>

            {error && (
              <div className="mb-4 p-3 bg-red-900/30 border border-red-500/30 rounded-lg text-red-400 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Describe your business or idea
                </label>
                <textarea
                  value={businessInput}
                  onChange={(e) => setBusinessInput(e.target.value)}
                  placeholder="e.g., A SaaS platform that helps small businesses automate their social media marketing..."
                  className="w-full h-32 px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-500 resize-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Posting Frequency
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['daily', 'weekly', 'monthly'] as const).map((freq) => (
                    <button
                      key={freq}
                      onClick={() => setPostingFrequency(freq)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        postingFrequency === freq
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      {freq.charAt(0).toUpperCase() + freq.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Number of Posts: {postCount}
                </label>
                <input
                  type="range"
                  min={1}
                  max={postingFrequency === 'daily' ? 30 : postingFrequency === 'weekly' ? 12 : 4}
                  value={postCount}
                  onChange={(e) => setPostCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                />
              </div>

              <div className="pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-400">Cost</span>
                  <span className="text-lg font-bold text-green-400">{getCreditCost()} credits</span>
                </div>
                <button
                  onClick={generateContent}
                  disabled={isGenerating}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                      </svg>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5" />
                      Generate Content
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              Tips for Better Content
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                Be specific about your target audience
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                Include your unique value proposition
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                Mention key industry trends or pain points
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Right Panel - Calendar & Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Calendar */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-400" />
                Content Calendar
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateMonth('prev')}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-lg font-medium min-w-[150px] text-center">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button
                  onClick={() => navigateMonth('next')}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1">
              {weekDays.map(day => (
                <div key={day} className="text-center text-sm text-gray-500 py-2">
                  {day}
                </div>
              ))}
              {Array.from({ length: getFirstDayOfMonth(currentMonth) }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {Array.from({ length: getDaysInMonth(currentMonth) }).map((_, i) => {
                const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i + 1)
                const content = getContentForDate(date)
                const isToday = formatDate(date) === formatDate(new Date())
                
                return (
                  <button
                    key={i}
                    className={`aspect-square p-2 rounded-xl border transition-all text-left ${
                      isToday
                        ? 'border-green-500 bg-green-500/10'
                        : content.length > 0
                        ? 'border-green-500/30 bg-green-500/5'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <span className={`text-sm font-medium ${isToday ? 'text-green-400' : 'text-gray-300'}`}>
                      {i + 1}
                    </span>
                    {content.length > 0 && (
                      <div className="mt-1">
                        <div className="flex gap-0.5">
                          {content.slice(0, 3).map((_, idx) => (
                            <div key={idx} className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Generated Content List */}
          {generatedContent.length > 0 && (
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                  Generated Posts ({generatedContent.length})
                </h2>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-1">
                    <Copy className="w-4 h-4" />
                    Copy All
                  </button>
                  <button className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                </div>
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                <AnimatePresence>
                  {generatedContent.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-gray-600 transition-all"
                    >
                      {editingItem?.id === item.id ? (
                        <div className="space-y-3">
                          <textarea
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className="w-full h-24 px-3 py-2 bg-gray-900 border border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateContent(item.id, editContent)}
                              className="px-3 py-1.5 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingItem(null)}
                              className="px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-start justify-between gap-4">
                            <p className="text-gray-300 text-sm leading-relaxed flex-1">
                              {item.content}
                            </p>
                            <div className="flex gap-1">
                              <button
                                onClick={() => {
                                  setEditingItem(item)
                                  setEditContent(item.content)
                                }}
                                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => deleteContent(item.id)}
                                className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {item.scheduledDate.toLocaleDateString()}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                item.status === 'draft' ? 'bg-yellow-500/20 text-yellow-400' :
                                item.status === 'scheduled' ? 'bg-green-500/20 text-green-400' :
                                'bg-blue-500/20 text-blue-400'
                              }`}>
                                {item.status}
                              </span>
                            </div>
                            <div className="flex gap-1">
                              {item.hashtags.slice(0, 3).map((tag, idx) => (
                                <span key={idx} className="text-xs text-green-400">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
