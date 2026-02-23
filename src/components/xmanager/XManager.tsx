'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Twitter, 
  Send, 
  Calendar, 
  Sparkles,
  Image,
  BarChart3,
  Heart,
  MessageCircle,
  Repeat2,
  Eye,
  MoreHorizontal,
  Plus,
  Clock,
  TrendingUp,
  Zap
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface Post {
  id: string
  content: string
  status: 'draft' | 'scheduled' | 'published'
  scheduledFor?: string
  engagement?: {
    likes: number
    replies: number
    retweets: number
    impressions: number
  }
  media?: string[]
}

const mockPosts: Post[] = [
  {
    id: '1',
    content: 'Just shipped a new feature! 🚀 AI-powered video clipping is now live. Turn your long-form content into viral shorts in seconds.',
    status: 'published',
    engagement: { likes: 245, replies: 32, retweets: 89, impressions: 12400 },
  },
  {
    id: '2',
    content: 'Thread: How we built an AI marketing platform that replaces entire teams 🧵',
    status: 'scheduled',
    scheduledFor: '2024-01-15T14:00:00',
  },
  {
    id: '3',
    content: 'The future of marketing is AI-first. Here\'s why...',
    status: 'draft',
  },
]

const analytics = {
  followers: 12450,
  followerGrowth: 12.5,
  engagement: 4.8,
  engagementGrowth: 8.2,
  impressions: 245000,
  impressionsGrowth: 23.1,
}

export function XManager() {
  const [activeTab, setActiveTab] = useState<'compose' | 'scheduled' | 'published' | 'analytics'>('compose')
  const [newPost, setNewPost] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const generatePost = async () => {
    setIsGenerating(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setNewPost('🤖 AI is revolutionizing marketing. Here\'s what I\'ve learned from building @NEXUS_AI:\n\n1. Speed beats perfection\n2. Automation scales what works\n3. Data drives decisions\n\nThe teams that adapt fastest will win.')
    setIsGenerating(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-green-400 bg-green-400/10 border-green-400/30'
      case 'scheduled': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30'
      case 'draft': return 'text-gray-400 bg-gray-400/10 border-gray-400/30'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Analytics Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Followers', value: analytics.followers.toLocaleString(), change: analytics.followerGrowth, icon: Twitter },
          { label: 'Engagement', value: `${analytics.engagement}%`, change: analytics.engagementGrowth, icon: BarChart3 },
          { label: 'Impressions', value: (analytics.impressions / 1000).toFixed(1) + 'K', change: analytics.impressionsGrowth, icon: Eye },
          { label: 'Best Time', value: '2:00 PM', change: 0, icon: Clock },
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
            {stat.change > 0 && (
              <div className="flex items-center gap-1 text-xs text-green-400 mt-1">
                <TrendingUp className="w-3 h-3" />
                +{stat.change}%
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-cyan-500/10">
        {[
          { id: 'compose', label: 'Compose', icon: Send },
          { id: 'scheduled', label: 'Scheduled', icon: Calendar },
          { id: 'published', label: 'Published', icon: Twitter },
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

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'compose' && (
          <motion.div
            key="compose"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Twitter className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-white">Alex Chen</p>
                  <p className="text-sm text-gray-400">@alexchen</p>
                </div>
              </div>

              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What's happening?"
                className="input-cyber min-h-[150px] resize-none mb-4"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-cyan-500/10 rounded-lg transition-colors text-cyan-400">
                    <Image className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={generatePost}
                    disabled={isGenerating}
                    className="flex items-center gap-2 px-3 py-2 bg-purple-500/10 border border-purple-500/30 rounded-lg text-purple-400 hover:bg-purple-500/20 transition-colors"
                  >
                    {isGenerating ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Sparkles className="w-4 h-4" />
                      </motion.div>
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span className="text-sm">AI Write</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-sm ${newPost.length > 280 ? 'text-red-400' : 'text-gray-400'}`}>
                    {newPost.length}/280
                  </span>
                  <GlowButton variant="primary" size="sm">
                    <Send className="w-4 h-4" />
                    Post
                  </GlowButton>
                </div>
              </div>
            </NeonCard>
          </motion.div>
        )}

        {activeTab === 'scheduled' && (
          <motion.div
            key="scheduled"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {mockPosts.filter(p => p.status === 'scheduled').map((post, index) => (
              <NeonCard key={post.id} glowColor="cyan">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Twitter className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium text-white">Alex Chen</span>
                      <span className="text-gray-500">@alexchen</span>
                      <span className="text-gray-500">·</span>
                      <span className="text-cyan-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.scheduledFor}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-3">{post.content}</p>
                    <div className="flex items-center gap-4">
                      <button className="text-sm text-cyan-400 hover:text-cyan-300">Edit</button>
                      <button className="text-sm text-red-400 hover:text-red-300">Delete</button>
                    </div>
                  </div>
                </div>
              </NeonCard>
            ))}
          </motion.div>
        )}

        {activeTab === 'published' && (
          <motion.div
            key="published"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {mockPosts.filter(p => p.status === 'published').map((post, index) => (
              <NeonCard key={post.id} glowColor="green">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Twitter className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium text-white">Alex Chen</span>
                      <span className="text-gray-500">@alexchen</span>
                      <span className="text-gray-500">·</span>
                      <span className="text-gray-500">2h ago</span>
                    </div>
                    <p className="text-gray-300 mb-3">{post.content}</p>
                    
                    {/* Engagement Stats */}
                    <div className="flex items-center gap-6 text-sm text-gray-400">
                      <span className="flex items-center gap-1 hover:text-red-400 transition-colors cursor-pointer">
                        <Heart className="w-4 h-4" />
                        {post.engagement?.likes}
                      </span>
                      <span className="flex items-center gap-1 hover:text-cyan-400 transition-colors cursor-pointer">
                        <MessageCircle className="w-4 h-4" />
                        {post.engagement?.replies}
                      </span>
                      <span className="flex items-center gap-1 hover:text-green-400 transition-colors cursor-pointer">
                        <Repeat2 className="w-4 h-4" />
                        {post.engagement?.retweets}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {(post.engagement?.impressions || 0) / 1000}K
                      </span>
                    </div>
                  </div>
                </div>
              </NeonCard>
            ))}
          </motion.div>
        )}

        {activeTab === 'analytics' && (
          <motion.div
            key="analytics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Performance Analytics</h3>
              </div>
              
              {/* Chart Placeholder */}
              <div className="h-64 flex items-end justify-between gap-2 mb-6">
                {Array.from({ length: 14 }).map((_, i) => {
                  const height = 30 + Math.random() * 70
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: i * 0.05 }}
                        className="w-full bg-gradient-to-t from-purple-500/50 to-purple-400/20 rounded-t-lg"
                      />
                    </div>
                  )
                })}
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-white">4.8%</p>
                  <p className="text-sm text-gray-400">Avg. Engagement</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">2:00 PM</p>
                  <p className="text-sm text-gray-400">Best Posting Time</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">Thread</p>
                  <p className="text-sm text-gray-400">Best Format</p>
                </div>
              </div>
            </NeonCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}