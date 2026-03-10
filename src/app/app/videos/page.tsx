'use client'

import { motion } from 'framer-motion'
import { 
  Video, 
  Play,
  Clock,
  Eye,
  MoreVertical,
  Search,
  Filter,
  Plus,
  Edit3,
  Trash2,
  Download
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'

const videos = [
  {
    id: 1,
    title: '5 Morning Habits for Success',
    thumbnail: null,
    duration: '0:58',
    views: '12.5K',
    status: 'published',
    platform: 'YouTube',
    createdAt: '2 days ago',
  },
  {
    id: 2,
    title: 'Productivity Tips for Creators',
    thumbnail: null,
    duration: '0:45',
    views: '8.2K',
    status: 'published',
    platform: 'YouTube',
    createdAt: '5 days ago',
  },
  {
    id: 3,
    title: 'Quick Workout Routine',
    thumbnail: null,
    duration: '1:23',
    views: '-',
    status: 'draft',
    platform: null,
    createdAt: '1 day ago',
  },
  {
    id: 4,
    title: 'Healthy Eating Guide',
    thumbnail: null,
    duration: '0:52',
    views: '-',
    status: 'processing',
    platform: null,
    createdAt: '3 hours ago',
  },
  {
    id: 5,
    title: 'Meditation for Beginners',
    thumbnail: null,
    duration: '0:37',
    views: '45.2K',
    status: 'published',
    platform: 'YouTube + TikTok',
    createdAt: '1 week ago',
  },
]

export default function VideosPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filteredVideos = videos.filter(video => {
    if (selectedFilter === 'all') return true
    return video.status === selectedFilter
  })

  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
          <h1 className="text-lg font-medium text-white">My Videos</h1>
          <Link href="/app/shorts/create">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-black rounded-lg text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Create New
            </motion.button>
          </Link>
        </header>

        <main className="p-6 max-w-7xl mx-auto">
          {/* Toolbar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-900/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:border-green-500 focus:outline-none"
              />
            </div>
            
            <div className="flex items-center gap-2">
              {['all', 'published', 'draft', 'processing'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedFilter === filter
                      ? 'bg-green-500 text-black'
                      : 'bg-neutral-900/40 text-neutral-400 hover:text-white'
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-2 px-4 py-2.5 bg-neutral-900/40 border border-white/10 rounded-xl text-white hover:bg-neutral-900/60 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Videos Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors group"
              >
                {/* Thumbnail */}
                <div className="aspect-video bg-gradient-to-br from-neutral-900 to-neutral-800 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Video className="w-12 h-12 text-neutral-600" />
                  </div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-black ml-1" />
                    </button>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white font-medium">
                    {video.duration}
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                      video.status === 'published'
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : video.status === 'draft'
                        ? 'bg-neutral-500/20 text-neutral-400 border border-neutral-500/30'
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {video.status.charAt(0).toUpperCase() + video.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-white font-medium mb-2 line-clamp-2">{video.title}</h3>
                  
                  <div className="flex items-center justify-between text-sm text-neutral-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{video.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{video.createdAt}</span>
                    </div>
                  </div>

                  {video.platform && (
                    <p className="text-xs text-neutral-500 mb-3">Published on {video.platform}</p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <Edit3 className="w-4 h-4" />
                      Edit
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button className="p-2 text-neutral-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredVideos.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto rounded-full bg-neutral-900/40 flex items-center justify-center mb-4">
                <Video className="w-8 h-8 text-neutral-500" />
              </div>
              <h3 className="text-white font-medium mb-2">No videos found</h3>
              <p className="text-neutral-400 text-sm mb-4">Create your first video to get started</p>
              <Link href="/app/shorts/create">
                <button className="px-6 py-3 bg-green-500 text-black rounded-xl font-medium hover:bg-green-400 transition-colors">
                  Create Video
                </button>
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
