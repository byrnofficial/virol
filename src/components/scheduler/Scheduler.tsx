'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  Plus,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
  MoreHorizontal,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Image,
  Type,
  Trash2,
  Edit3
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface ScheduledPost {
  id: string
  content: string
  platforms: string[]
  scheduledTime: string
  status: 'scheduled' | 'published' | 'failed'
  media?: string
}

const mockPosts: ScheduledPost[] = [
  {
    id: '1',
    content: 'Excited to share our latest AI marketing insights! 🚀',
    platforms: ['twitter', 'linkedin'],
    scheduledTime: '2024-01-15T09:00:00',
    status: 'scheduled',
  },
  {
    id: '2',
    content: 'How AI is transforming content creation in 2024',
    platforms: ['twitter', 'linkedin', 'instagram'],
    scheduledTime: '2024-01-15T14:30:00',
    status: 'scheduled',
    media: 'image',
  },
  {
    id: '3',
    content: 'Behind the scenes at NEXUS AI HQ',
    platforms: ['instagram', 'facebook'],
    scheduledTime: '2024-01-14T16:00:00',
    status: 'published',
  },
]

const platformIcons = {
  twitter: { icon: Twitter, color: 'text-blue-400', bg: 'bg-blue-500/20' },
  linkedin: { icon: Linkedin, color: 'text-blue-600', bg: 'bg-blue-700/20' },
  instagram: { icon: Instagram, color: 'text-pink-400', bg: 'bg-pink-500/20' },
  facebook: { icon: Facebook, color: 'text-blue-500', bg: 'bg-blue-600/20' },
}

export function Scheduler() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showComposer, setShowComposer] = useState(false)
  const [newPost, setNewPost] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['twitter'])

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    )
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(selectedDate)
  const firstDay = getFirstDayOfMonth(selectedDate)

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Scheduled', value: '12', color: 'cyan' },
          { label: 'Published (7d)', value: '28', color: 'green' },
          { label: 'Engagement', value: '4.2%', color: 'purple' },
          { label: 'Best Time', value: '2PM', color: 'pink' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 p-4"
          >
            <p className="text-sm text-gray-400">{stat.label}</p>
            <p className={`text-2xl font-bold text-${stat.color}-400`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <NeonCard glowColor="cyan" className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">
              {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))}
                className="p-2 hover:bg-cyan-500/10 rounded-lg transition-colors"
              >
                ←
              </button>
              <button 
                onClick={() => setSelectedDate(new Date())}
                className="px-3 py-1.5 text-sm bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/30"
              >
                Today
              </button>
              <button 
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))}
                className="p-2 hover:bg-cyan-500/10 rounded-lg transition-colors"
              >
                →
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm text-gray-500 py-2">
                {day}
              </div>
            ))}
            
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const hasPost = mockPosts.some(post => 
                new Date(post.scheduledTime).getDate() === day
              )
              return (
                <motion.button
                  key={day}
                  whileHover={{ scale: 1.05 }}
                  className={`
                    aspect-square rounded-lg flex items-center justify-center relative
                    ${day === new Date().getDate() 
                      ? 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-400' 
                      : 'bg-[#0a0a0f] text-gray-300 hover:bg-cyan-500/10'
                    }
                  `}
                >
                  {day}
                  {hasPost && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                      <div className="w-1 h-1 rounded-full bg-cyan-400" />
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </NeonCard>

        {/* Upcoming Posts */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Upcoming</h3>
            <GlowButton 
              variant="primary" 
              size="sm"
              onClick={() => setShowComposer(true)}
            >
              <Plus className="w-4 h-4" />
              New Post
            </GlowButton>
          </div>

          {mockPosts.filter(p => p.status === 'scheduled').map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 p-4"
            >
              <div className="flex items-start gap-3">
                <div className="flex -space-x-2">
                  {post.platforms.slice(0, 3).map(platform => {
                    const config = platformIcons[platform as keyof typeof platformIcons]
                    return (
                      <div 
                        key={platform}
                        className={`w-8 h-8 rounded-full ${config.bg} flex items-center justify-center border-2 border-[#12121a]`}
                      >
                        <config.icon className={`w-4 h-4 ${config.color}`} />
                      </div>
                    )
                  })}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-300 line-clamp-2">{post.content}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    {new Date(post.scheduledTime).toLocaleString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      hour: 'numeric',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Composer Modal */}
      <AnimatePresence>
        {showComposer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowComposer(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-[#12121a] rounded-2xl border border-cyan-500/20 p-6 w-full max-w-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Create Post</h3>
                <button 
                  onClick={() => setShowComposer(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Platform Selection */}
              <div className="flex gap-2 mb-4">
                {Object.entries(platformIcons).map(([platform, config]) => (
                  <button
                    key={platform}
                    onClick={() => togglePlatform(platform)}
                    className={`
                      p-3 rounded-lg border transition-all
                      ${selectedPlatforms.includes(platform)
                        ? `${config.bg} border-${platform === 'twitter' ? 'blue' : platform === 'linkedin' ? 'blue' : platform === 'instagram' ? 'pink' : 'blue'}-500/50`
                        : 'bg-[#0a0a0f] border-cyan-500/10 hover:border-cyan-500/30'
                      }
                    `}
                  >
                    <config.icon className={`w-5 h-5 ${selectedPlatforms.includes(platform) ? config.color : 'text-gray-500'}`} />
                  </button>
                ))}
              </div>

              {/* Content Input */}
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What would you like to share?"
                className="input-cyber min-h-[120px] resize-none mb-4"
              />

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-cyan-500/10 rounded-lg text-cyan-400">
                    <Image className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-cyan-500/10 rounded-lg text-cyan-400">
                    <Sparkles className="w-5 h-5" />
                  </button>
                </div>
                <GlowButton variant="primary" size="sm">
                  Schedule Post
                </GlowButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}