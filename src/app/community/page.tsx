'use client'

import { motion } from 'framer-motion'
import { Users, MessageSquare, Heart, Share2, Plus } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function CommunityPage() {
  const posts = [
    {
      id: 1,
      author: 'Sarah Chen',
      avatar: 'S',
      role: 'Marketing Director',
      content: 'Just hit 100K views on our latest AI-generated campaign! The ROI has been incredible. Thanks NEXUS AI! 🚀',
      likes: 234,
      comments: 45,
      shares: 12,
      time: '2 hours ago'
    },
    {
      id: 2,
      author: 'Mike Johnson',
      avatar: 'M',
      role: 'Content Creator',
      content: 'Pro tip: Use the B-roll generator with custom style prompts for better brand consistency. Here\'s what worked for us...',
      likes: 156,
      comments: 23,
      shares: 8,
      time: '5 hours ago'
    },
    {
      id: 3,
      author: 'Emma Davis',
      avatar: 'E',
      role: 'Growth Lead',
      content: 'Would love to see more integrations with CRM tools. Currently using the API and it\'s been smooth!',
      likes: 89,
      comments: 34,
      shares: 5,
      time: '1 day ago'
    },
  ]

  const topics = [
    { name: 'Tips & Tricks', count: 1234 },
    { name: 'Showcase', count: 567 },
    { name: 'Feedback', count: 234 },
    { name: 'General', count: 890 },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <div className="ml-[280px] min-h-screen">
        <Header />
        
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-600/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Community</h1>
                  <p className="text-gray-400">Connect with fellow NEXUS AI users</p>
                </div>
              </div>
              <GlowButton>
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </GlowButton>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Posts Feed */}
            <div className="lg:col-span-2 space-y-6">
              {posts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <NeonCard glowColor="orange">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">{post.avatar}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white font-semibold">{post.author}</span>
                          <span className="text-sm text-gray-500">• {post.role}</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-3">{post.time}</p>
                        <p className="text-gray-300 mb-4">{post.content}</p>
                        
                        <div className="flex items-center gap-6">
                          <button className="flex items-center gap-2 text-gray-500 hover:text-pink-400 transition-colors">
                            <Heart className="w-4 h-4" />
                            <span className="text-sm">{post.likes}</span>
                          </button>
                          <button className="flex items-center gap-2 text-gray-500 hover:text-blue-400 transition-colors">
                            <MessageSquare className="w-4 h-4" />
                            <span className="text-sm">{post.comments}</span>
                          </button>
                          <button className="flex items-center gap-2 text-gray-500 hover:text-green-400 transition-colors">
                            <Share2 className="w-4 h-4" />
                            <span className="text-sm">{post.shares}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </NeonCard>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <NeonCard glowColor="blue">
                <h2 className="text-lg font-semibold text-white mb-4">Popular Topics</h2>
                <div className="space-y-2">
                  {topics.map((topic) => (
                    <button 
                      key={topic.name}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#1a1a1a] transition-colors"
                    >
                      <span className="text-gray-300">#{topic.name}</span>
                      <span className="text-sm text-gray-500">{topic.count} posts</span>
                    </button>
                  ))}
                </div>
              </NeonCard>

              <NeonCard glowColor="green">
                <h2 className="text-lg font-semibold text-white mb-4">Community Stats</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Members</span>
                    <span className="text-white font-medium">12,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Online</span>
                    <span className="text-green-400 font-medium">324</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Posts Today</span>
                    <span className="text-white font-medium">156</span>
                  </div>
                </div>
              </NeonCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}