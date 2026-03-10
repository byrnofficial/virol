'use client'

import { motion } from 'framer-motion'
import { Bookmark, Search, Filter, Trash2, ExternalLink, Clock } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function SavedContentPage() {
  const savedItems = [
    {
      id: 1,
      title: '10 AI Marketing Trends for 2026',
      type: 'Blog Post',
      savedDate: 'Feb 20, 2026',
      preview: 'Artificial intelligence is transforming how marketers create, distribute, and analyze content...'
    },
    {
      id: 2,
      title: 'Video Script: Product Launch',
      type: 'Video Script',
      savedDate: 'Feb 18, 2026',
      preview: 'Opening shot: Wide angle of city skyline. Narrator: "Introducing the future of..."'
    },
    {
      id: 3,
      title: 'Social Media Calendar Template',
      type: 'Template',
      savedDate: 'Feb 15, 2026',
      preview: 'A complete 30-day social media content calendar with post ideas and timing...'
    },
    {
      id: 4,
      title: 'Email Sequence: Onboarding',
      type: 'Email Series',
      savedDate: 'Feb 12, 2026',
      preview: 'Welcome to NEXUS AI! Here\'s how to get the most out of your new marketing...'
    },
    {
      id: 5,
      title: 'SEO Keywords: AI Tools',
      type: 'Research',
      savedDate: 'Feb 10, 2026',
      preview: 'Top keywords: ai marketing tools (12.5K searches), content automation (8.2K)...'
    },
  ]

  const filters = ['All', 'Blog Posts', 'Scripts', 'Templates', 'Emails', 'Research']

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
                  <Bookmark className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Saved Content</h1>
                  <p className="text-gray-400">Your saved templates, drafts, and ideas</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search saved content..."
                    className="pl-10 pr-4 py-2 bg-[#12121a] border border-gray-800 rounded-xl text-white text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#12121a] text-gray-400 rounded-xl hover:text-white transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
              </div>
            </div>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-2 mb-8 overflow-x-auto"
          >
            {filters.map((filter, i) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  i === 0 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-[#12121a] text-gray-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>

          {/* Saved Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {savedItems.map((item) => (
              <NeonCard key={item.id} glowColor="orange" hoverEffect={true}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      item.type === 'Blog Post' ? 'bg-blue-500/20 text-blue-400' :
                      item.type === 'Video Script' ? 'bg-red-500/20 text-red-400' :
                      item.type === 'Template' ? 'bg-green-500/20 text-green-400' :
                      item.type === 'Email Series' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-amber-500/20 text-amber-400'
                    }`}>
                      {item.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-500 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-blue-400 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.preview}</p>
                
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  Saved {item.savedDate}
                </div>
              </NeonCard>
            ))}
          </motion.div>
        </main>
      </div>
    </div>
  )
}