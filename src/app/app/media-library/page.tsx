'use client'

import { motion } from 'framer-motion'
import { Image, Upload, Folder, Grid, List, Search } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function MediaLibraryPage() {
  const folders = [
    { name: 'Brand Assets', count: 24 },
    { name: 'Social Media', count: 156 },
    { name: 'Video Content', count: 42 },
    { name: 'Logos', count: 8 },
  ]

  const recentFiles = [
    { name: 'hero-banner.png', size: '2.4 MB', type: 'image' },
    { name: 'product-demo.mp4', size: '45.2 MB', type: 'video' },
    { name: 'logo-white.svg', size: '12 KB', type: 'vector' },
    { name: 'social-post.jpg', size: '1.8 MB', type: 'image' },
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
                  <Image className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Media Library</h1>
                  <p className="text-gray-400">Manage your images, videos, and assets</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search media..."
                    className="pl-10 pr-4 py-2 bg-[#12121a] border border-gray-800 rounded-xl text-white text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <GlowButton>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </GlowButton>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Folders */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-white">Folders</h2>
              {folders.map((folder, i) => (
                <NeonCard key={i} glowColor="blue" hoverEffect={true}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Folder className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{folder.name}</p>
                      <p className="text-sm text-gray-500">{folder.count} files</p>
                    </div>
                  </div>
                </NeonCard>
              ))}
            </div>

            {/* Recent Files */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Recent Files</h2>
                <div className="flex gap-2">
                  <button className="p-2 text-orange-400 bg-orange-500/20 rounded-lg">
                    <Grid className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-white transition-colors">
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <NeonCard glowColor="orange">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {recentFiles.map((file, i) => (
                    <div key={i} className="p-4 bg-[#0a0a0a] rounded-xl text-center">
                      <div className="aspect-square bg-[#1a1a1a] rounded-lg flex items-center justify-center mb-3">
                        <Image className="w-8 h-8 text-gray-600" />
                      </div>
                      <p className="text-white text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-gray-500">{file.size}</p>
                    </div>
                  ))}
                </div>
              </NeonCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}