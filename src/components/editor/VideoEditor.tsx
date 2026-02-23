'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Scissors,
  Type,
  Music,
  Image,
  Wand2,
  Download,
  Undo,
  Redo,
  Layers,
  Volume2,
  Maximize2
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface TimelineItem {
  id: string
  type: 'video' | 'audio' | 'text' | 'image'
  name: string
  start: number
  duration: number
  track: number
}

export function VideoEditor() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(120)
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [timeline, setTimeline] = useState<TimelineItem[]>([
    { id: '1', type: 'video', name: 'Main Clip', start: 0, duration: 60, track: 0 },
    { id: '2', type: 'audio', name: 'Background Music', start: 0, duration: 120, track: 1 },
    { id: '3', type: 'text', name: 'Title Card', start: 5, duration: 5, track: 2 },
  ])

  const videoRef = useRef<HTMLVideoElement>(null)

  const tools = [
    { id: 'cut', icon: Scissors, name: 'Cut', color: 'cyan' },
    { id: 'text', icon: Type, name: 'Text', color: 'purple' },
    { id: 'audio', icon: Music, name: 'Audio', color: 'pink' },
    { id: 'image', icon: Image, name: 'Image', color: 'blue' },
    { id: 'ai', icon: Wand2, name: 'AI Enhance', color: 'green' },
  ]

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-4">
      {/* Main Editor Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Preview */}
        <div className="lg:col-span-3">
          <NeonCard glowColor="cyan" className="h-full">
            <div className="aspect-video bg-gradient-to-br from-cyan-500/10 to-purple-600/10 rounded-lg relative overflow-hidden group">
              {/* Video Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {isPlaying ? (
                      <Pause className="w-8 h-8 text-cyan-400" />
                    ) : (
                      <Play className="w-8 h-8 text-cyan-400 ml-1" />
                    )}
                  </div>
                  <p className="text-gray-400">Preview your video here</p>
                </div>
              </div>

              {/* Overlay Controls */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/60 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <input
                      type="range"
                      min={0}
                      max={duration}
                      value={currentTime}
                      onChange={(e) => setCurrentTime(parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  
                  {/* Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <SkipBack className="w-5 h-5 text-white" />
                      </button>
                      <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-3 bg-cyan-500 hover:bg-cyan-400 rounded-lg transition-colors"
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5 text-black" />
                        ) : (
                          <Play className="w-5 h-5 text-black ml-0.5" />
                        )}
                      </button>
                      <button 
                        onClick={() => setCurrentTime(Math.min(duration, currentTime + 10))}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <SkipForward className="w-5 h-5 text-white" />
                      </button>
                      <span className="text-white text-sm ml-2">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <Volume2 className="w-5 h-5 text-white" />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <Maximize2 className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </NeonCard>
        </div>

        {/* Tools Panel */}
        <div>
          <NeonCard glowColor="purple" className="h-full">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              Tools
            </h3>
            
            <div className="space-y-2">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id)}
                  className={`
                    w-full flex items-center gap-3 p-3 rounded-lg transition-all
                    ${selectedTool === tool.id
                      ? `bg-${tool.color}-500/20 border border-${tool.color}-500/50 text-${tool.color}-400`
                      : 'bg-[#0a0a0f] border border-cyan-500/10 text-gray-400 hover:border-cyan-500/30'
                    }
                  `}
                >
                  <tool.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{tool.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-cyan-500/10">
              <h3 className="text-sm font-semibold text-white mb-4">History</h3>
              <div className="flex gap-2">
                <button className="flex-1 p-2 bg-[#0a0a0f] rounded-lg text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2">
                  <Undo className="w-4 h-4" />
                  <span className="text-xs">Undo</span>
                </button>
                <button className="flex-1 p-2 bg-[#0a0a0f] rounded-lg text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2">
                  <Redo className="w-4 h-4" />
                  <span className="text-xs">Redo</span>
                </button>
              </div>
            </div>

            <div className="mt-6">
              <GlowButton variant="primary" size="sm" className="w-full">
                <Download className="w-4 h-4" />
                Export Video
              </GlowButton>
            </div>
          </NeonCard>
        </div>
      </div>

      {/* Timeline */}
      <NeonCard glowColor="cyan">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Timeline</h3>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Zoom:</span>
            <input type="range" min={50} max={200} defaultValue={100} className="w-20" />
          </div>
        </div>

        {/* Tracks */}
        <div className="space-y-2">
          {[0, 1, 2].map((trackNum) => (
            <div key={trackNum} className="flex items-center gap-4">
              <div className="w-24 text-xs text-gray-400 text-right">
                {trackNum === 0 ? 'Video' : trackNum === 1 ? 'Audio' : 'Text'}
              </div>
              <div className="flex-1 h-12 bg-[#0a0a0f] rounded-lg relative overflow-hidden">
                {/* Time markers */}
                <div className="absolute inset-0 flex">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="flex-1 border-r border-cyan-500/5" />
                  ))}
                </div>
                
                {/* Clips */}
                {timeline
                  .filter(item => item.track === trackNum)
                  .map((item) => (
                    <motion.div
                      key={item.id}
                      layoutId={item.id}
                      className={`
                        absolute top-1 bottom-1 rounded-md cursor-move
                        ${item.type === 'video' ? 'bg-cyan-500/30 border border-cyan-500/50' : ''}
                        ${item.type === 'audio' ? 'bg-purple-500/30 border border-purple-500/50' : ''}
                        ${item.type === 'text' ? 'bg-pink-500/30 border border-pink-500/50' : ''}
                      `}
                      style={{
                        left: `${(item.start / duration) * 100}%`,
                        width: `${(item.duration / duration) * 100}%`,
                      }}
                    >
                      <div className="px-2 py-1 text-xs text-white truncate">
                        {item.name}
                      </div>
                    </motion.div>
                  ))
                }
                
                {/* Playhead */}
                <div 
                  className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                  style={{ left: `${(currentTime / duration) * 100}%` }}
                >
                  <div className="absolute -top-1 -translate-x-1/2 w-3 h-3 bg-red-500 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Time ruler */}
        <div className="flex mt-2 ml-28">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex-1 text-xs text-gray-500">
              {formatTime(i * 10)}
            </div>
          ))}
        </div>
      </NeonCard>
    </div>
  )
}