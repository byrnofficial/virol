'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Video, Sparkles, Wand2 } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { VideoUploader } from '@/components/video/VideoUploader'
import { ClipGenerator } from '@/components/video/ClipGenerator'
import { NeonCard } from '@/components/ui/NeonCard'

export default function VideoClippingPage() {
  const [videoFile, setVideoFile] = useState<File | null>(null)

  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-[260px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                <Video className="w-5 h-5 text-cyan-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">AI Video Clipping</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Upload your long-form content and let AI extract the most viral moments automatically.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upload Section */}
              <NeonCard glowColor="cyan">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  Upload Video
                </h2>
                <VideoUploader 
                  onUpload={setVideoFile} 
                  onClear={() => setVideoFile(null)} 
                />
              </NeonCard>

              {/* Clip Generator */}
              {videoFile && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ClipGenerator videoFile={videoFile} />
                </motion.div>
              )}
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              <NeonCard glowColor="purple">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-purple-400" />
                  How It Works
                </h3>
                <ul className="space-y-3">
                  {[
                    'Upload your long-form video content',
                    'AI analyzes engagement patterns',
                    'Extracts top viral moments',
                    'Optimizes for each platform',
                    'Ready to post or schedule',
                  ].map((step, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-gray-400">
                      <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </NeonCard>

              <NeonCard glowColor="pink">
                <h3 className="text-lg font-semibold text-white mb-4">Pro Tips</h3>
                <div className="space-y-3 text-sm text-gray-400">
                  <p>• Videos over 10 minutes work best</p>
                  <p>• High-energy moments get prioritized</p>
                  <p>• First 3 seconds are crucial for hooks</p>
                  <p>• Vertical format performs 2x better</p>
                </div>
              </NeonCard>

              {/* Usage Stats */}
              <div className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 p-4">
                <h4 className="text-sm font-medium text-white mb-3">Monthly Usage</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Videos Processed</span>
                    <span className="text-white">12 / 50</span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="w-1/4 h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full" />
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Clips Generated</span>
                    <span className="text-white">48 / 200</span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="w-1/5 h-full bg-gradient-to-r from-purple-500 to-pink-600 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}