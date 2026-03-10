'use client'

import { motion } from 'framer-motion'
import { Scissors, Sparkles, Keyboard } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { VideoEditor } from '@/components/editor/VideoEditor'
import { NeonCard } from '@/components/ui/NeonCard'

const shortcuts = [
  { key: 'Space', action: 'Play/Pause' },
  { key: '← / →', action: 'Seek 1s' },
  { key: 'Shift + ←', action: 'Seek 10s' },
  { key: 'C', action: 'Cut at playhead' },
  { key: 'Delete', action: 'Remove clip' },
  { key: 'Ctrl + Z', action: 'Undo' },
  { key: 'Ctrl + Y', action: 'Redo' },
  { key: 'Ctrl + S', action: 'Save project' },
]

export default function EditorPage() {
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
            className="mb-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-600/20 flex items-center justify-center">
                <Scissors className="w-5 h-5 text-pink-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Video Editor</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Professional video editing with AI assistance and real-time preview.
            </p>
          </motion.div>

          <VideoEditor />

          {/* Help Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Auto-remove silence</li>
                <li>• Smart caption generation</li>
                <li>• Background noise removal</li>
                <li>• Auto color correction</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Keyboard className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Shortcuts</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {shortcuts.slice(0, 4).map((shortcut, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <span className="px-2 py-1 bg-[#0a0a0f] rounded text-purple-400 font-mono">
                      {shortcut.key}
                    </span>
                  </div>
                ))}
              </div>
            </NeonCard>

            <NeonCard glowColor="pink">
              <h3 className="text-lg font-semibold text-white mb-4">Export Settings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Resolution</span>
                  <span className="text-white">4K (3840×2160)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Format</span>
                  <span className="text-white">MP4 (H.264)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Frame Rate</span>
                  <span className="text-white">60 fps</span>
                </div>
              </div>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}