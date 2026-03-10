'use client'

import { motion } from 'framer-motion'
import { 
  Image as ImageIcon, 
  Video, 
  Upload,
  Search,
  Filter,
  MoreVertical,
  Folder,
  Grid3X3,
  List
} from 'lucide-react'
import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'

const mediaItems = [
  {
    id: 1,
    name: 'Workout Intro.mp4',
    type: 'video',
    size: '24.5 MB',
    duration: '0:45',
    thumbnail: null,
    date: '2 hours ago',
  },
  {
    id: 2,
    name: 'Fitness Thumbnail.png',
    type: 'image',
    size: '2.1 MB',
    dimensions: '1280x720',
    thumbnail: null,
    date: '3 hours ago',
  },
  {
    id: 3,
    name: 'Product Demo.mp4',
    type: 'video',
    size: '156 MB',
    duration: '3:24',
    thumbnail: null,
    date: '1 day ago',
  },
  {
    id: 4,
    name: 'Logo Animation.mp4',
    type: 'video',
    size: '12.3 MB',
    duration: '0:08',
    thumbnail: null,
    date: '2 days ago',
  },
  {
    id: 5,
    name: 'Banner Design.png',
    type: 'image',
    size: '4.5 MB',
    dimensions: '2560x1440',
    thumbnail: null,
    date: '3 days ago',
  },
  {
    id: 6,
    name: 'Testimonial.mp4',
    type: 'video',
    size: '89.2 MB',
    duration: '1:15',
    thumbnail: null,
    date: '1 week ago',
  },
]

export default function MediaLibraryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filteredItems = mediaItems.filter(item => {
    if (selectedFilter === 'all') return true
    return item.type === selectedFilter
  })

  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
          <h1 className="text-lg font-medium text-white">Media Library</h1>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-black rounded-lg text-sm font-medium"
          >
            <Upload className="w-4 h-4" />
            Upload
          </motion.button>
        </header>

        <main className="p-6 max-w-7xl mx-auto">
          {/* Toolbar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              <input
                type="text"
                placeholder="Search media..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-900/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:border-green-500 focus:outline-none"
              />
            </div>
            
            <div className="flex items-center gap-2">
              {['all', 'video', 'image'].map((filter) => (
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

            <div className="flex items-center gap-1 bg-neutral-900/40 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white/10 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Storage Usage */}
          <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Folder className="w-5 h-5 text-green-400" />
                <span className="text-white font-medium">Storage</span>
              </div>
              <span className="text-neutral-400 text-sm">2.1 GB of 50 GB used</span>
            </div>
            <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div className="h-full w-[20%] bg-gradient-to-r from-green-500 to-teal-500 rounded-full" />
            </div>
          </div>

          {/* Media Grid */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {/* Upload Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="aspect-square border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-green-500/50 hover:bg-green-500/5 transition-all cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Upload className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-neutral-400 text-sm font-medium">Upload Media</span>
              </motion.div>

              {/* Media Items */}
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="aspect-square bg-neutral-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors group relative"
                >
                  {/* Thumbnail Placeholder */}
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-800">
                    {item.type === 'video' ? (
                      <Video className="w-12 h-12 text-neutral-600" />
                    ) : (
                      <ImageIcon className="w-12 h-12 text-neutral-600" />
                    )}
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-sm font-medium truncate">{item.name}</p>
                    <p className="text-neutral-400 text-xs">{item.size} • {item.date}</p>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.type === 'video'
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {item.type === 'video' ? item.duration : item.dimensions}
                    </span>
                  </div>

                  {/* Actions */}
                  <button className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-black/50 rounded-lg hover:bg-black/70">
                    <MoreVertical className="w-4 h-4 text-white" />
                  </button>
                </motion.div>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead className="border-b border-white/10">
                  <tr className="text-left text-neutral-400 text-sm">
                    <th className="px-6 py-4 font-medium">Name</th>
                    <th className="px-6 py-4 font-medium">Type</th>
                    <th className="px-6 py-4 font-medium">Size</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center">
                            {item.type === 'video' ? (
                              <Video className="w-5 h-5 text-purple-400" />
                            ) : (
                              <ImageIcon className="w-5 h-5 text-blue-400" />
                            )}
                          </div>
                          <span className="text-white font-medium">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          item.type === 'video'
                            ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                            : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-neutral-400">{item.size}</td>
                      <td className="px-6 py-4 text-neutral-400">{item.date}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-neutral-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
