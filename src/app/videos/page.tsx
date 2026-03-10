'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Video, Play, Clock, Eye, Heart, ArrowLeft, Plus, Filter, Search } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

interface VideoItem {
  id: string
  title: string
  thumbnail: string
  duration: string
  views: number
  likes: number
  status: 'published' | 'draft' | 'scheduled'
  createdAt: string
  platform: string
}

export default function VideosPage() {
  const [videos, setVideos] = useState<VideoItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'scheduled'>('all')
  const supabase = createClient()

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    // Mock data for now - in production this would fetch from Supabase
    const mockVideos: VideoItem[] = [
      {
        id: '1',
        title: 'How to Grow Your Audience in 2024',
        thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=225&fit=crop',
        duration: '0:45',
        views: 12500,
        likes: 890,
        status: 'published',
        createdAt: '2024-03-01',
        platform: 'YouTube Shorts'
      },
      {
        id: '2',
        title: '5 Productivity Hacks for Creators',
        thumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=225&fit=crop',
        duration: '0:58',
        views: 8200,
        likes: 456,
        status: 'published',
        createdAt: '2024-02-28',
        platform: 'TikTok'
      },
      {
        id: '3',
        title: 'Behind the Scenes: Content Creation',
        thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=225&fit=crop',
        duration: '1:15',
        views: 0,
        likes: 0,
        status: 'draft',
        createdAt: '2024-03-05',
        platform: 'Instagram Reels'
      },
      {
        id: '4',
        title: 'The Future of AI in Marketing',
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop',
        duration: '0:32',
        views: 0,
        likes: 0,
        status: 'scheduled',
        createdAt: '2024-03-10',
        platform: 'YouTube Shorts'
      }
    ]
    
    setVideos(mockVideos)
    setLoading(false)
  }

  const filteredVideos = videos.filter(v => filter === 'all' || v.status === filter)

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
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
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <Video className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display">My Videos</h1>
            <p className="text-gray-400">Manage and track all your content</p>
          </div>
        </div>
        <Link
          href="/app/create/short"
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-medium rounded-xl transition-all"
        >
          <Plus className="w-5 h-5" />
          Create New
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          {(['all', 'published', 'draft', 'scheduled'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-cyan-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search videos..."
              className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors">
            <Filter className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Videos Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
        </div>
      ) : filteredVideos.length === 0 ? (
        <div className="text-center py-16">
          <Video className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No videos found</h3>
          <p className="text-gray-400 mb-6">Create your first video to get started</p>
          <Link
            href="/app/create/short"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Create Video
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-xl overflow-hidden hover:border-gray-600 transition-all group"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                    <Play className="w-6 h-6 text-white" />
                  </button>
                </div>
                <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs text-white">
                  {video.duration}
                </div>
                <div className={`absolute top-2 left-2 px-2 py-1 rounded text-xs font-medium ${
                  video.status === 'published' ? 'bg-green-500/80 text-white' :
                  video.status === 'scheduled' ? 'bg-blue-500/80 text-white' :
                  'bg-gray-500/80 text-white'
                }`}>
                  {video.status}
                </div>
              </div>
              
              {/* Info */}
              <div className="p-4">
                <h3 className="font-medium text-white mb-2 line-clamp-2">{video.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{video.platform}</p>
                
                {video.status === 'published' && (
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {formatNumber(video.views)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {formatNumber(video.likes)}
                    </span>
                  </div>
                )}
                
                {video.status === 'scheduled' && (
                  <div className="flex items-center gap-1 text-sm text-blue-400">
                    <Clock className="w-4 h-4" />
                    Scheduled for {new Date(video.createdAt).toLocaleDateString()}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
