'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Scissors, 
  Sparkles, 
  Clock, 
  Zap, 
  Play, 
  Download,
  Loader2,
  CheckCircle2,
  Eye
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface Clip {
  id: string
  startTime: number
  endTime: number
  duration: number
  thumbnail: string
  title: string
  viralScore: number
  views: string
}

interface ClipGeneratorProps {
  videoFile: File | null
}

export function ClipGenerator({ videoFile }: ClipGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [clips, setClips] = useState<Clip[]>([])
  const [selectedClip, setSelectedClip] = useState<Clip | null>(null)
  const [settings, setSettings] = useState({
    clipCount: 5,
    minDuration: 15,
    maxDuration: 60,
    focus: 'viral',
  })

  const generateClips = async () => {
    setIsGenerating(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Mock generated clips
    const mockClips: Clip[] = [
      {
        id: '1',
        startTime: 45,
        endTime: 95,
        duration: 50,
        thumbnail: '/api/placeholder/320/180',
        title: 'The Hook Moment',
        viralScore: 95,
        views: '2.4M',
      },
      {
        id: '2',
        startTime: 120,
        endTime: 165,
        duration: 45,
        thumbnail: '/api/placeholder/320/180',
        title: 'Key Insight',
        viralScore: 88,
        views: '1.8M',
      },
      {
        id: '3',
        startTime: 200,
        endTime: 240,
        duration: 40,
        thumbnail: '/api/placeholder/320/180',
        title: 'Call to Action',
        viralScore: 82,
        views: '1.2M',
      },
      {
        id: '4',
        startTime: 15,
        endTime: 45,
        duration: 30,
        thumbnail: '/api/placeholder/320/180',
        title: 'Opening Statement',
        viralScore: 78,
        views: '980K',
      },
      {
        id: '5',
        startTime: 300,
        endTime: 345,
        duration: 45,
        thumbnail: '/api/placeholder/320/180',
        title: 'Closing Impact',
        viralScore: 75,
        views: '850K',
      },
    ]
    
    setClips(mockClips)
    setIsGenerating(false)
  }

  const getViralScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400 bg-green-400/10 border-green-400/30'
    if (score >= 80) return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30'
    if (score >= 70) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'
    return 'text-gray-400 bg-gray-400/10 border-gray-400/30'
  }

  return (
    <div className="space-y-6">
      {/* Settings Panel */}
      <NeonCard glowColor="cyan">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
            <Scissors className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">AI Clip Generator</h3>
            <p className="text-sm text-gray-400">Extract viral moments automatically</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Number of Clips
            </label>
            <input
              type="number"
              value={settings.clipCount}
              onChange={(e) => setSettings({ ...settings, clipCount: parseInt(e.target.value) })}
              min={1}
              max={10}
              className="input-cyber"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Min Duration (sec)
            </label>
            <input
              type="number"
              value={settings.minDuration}
              onChange={(e) => setSettings({ ...settings, minDuration: parseInt(e.target.value) })}
              min={5}
              max={60}
              className="input-cyber"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Max Duration (sec)
            </label>
            <input
              type="number"
              value={settings.maxDuration}
              onChange={(e) => setSettings({ ...settings, maxDuration: parseInt(e.target.value) })}
              min={15}
              max={180}
              className="input-cyber"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm text-gray-400">Focus:</span>
          <div className="flex gap-2">
            {['viral', 'engagement', 'conversion'].map((focus) => (
              <button
                key={focus}
                onClick={() => setSettings({ ...settings, focus })}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${settings.focus === focus
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'bg-[#0a0a0f] text-gray-400 border border-cyan-500/10 hover:border-cyan-500/30'
                  }
                `}
              >
                {focus.charAt(0).toUpperCase() + focus.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <GlowButton
          onClick={generateClips}
          disabled={isGenerating || !videoFile}
          variant="primary"
          size="lg"
          className="w-full"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Video...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate AI Clips
            </>
          )}
        </GlowButton>
      </NeonCard>

      {/* Generated Clips */}
      <AnimatePresence>
        {clips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Generated Clips ({clips.length})
              </h3>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-gray-400">AI Optimized</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clips.map((clip, index) => (
                <motion.div
                  key={clip.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedClip(clip)}
                  className={`
                    group relative rounded-xl overflow-hidden cursor-pointer
                    border-2 transition-all duration-300
                    ${selectedClip?.id === clip.id
                      ? 'border-cyan-500 shadow-[0_0_30px_rgba(0,245,255,0.3)]'
                      : 'border-cyan-500/20 hover:border-cyan-500/50'
                    }
                  `}
                >
                  {/* Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-cyan-500/20 to-purple-600/20 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play className="w-12 h-12 text-white/50 group-hover:text-white group-hover:scale-110 transition-all" />
                    </div>
                    
                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {clip.duration}s
                    </div>
                    
                    {/* Viral Score */}
                    <div className={`absolute top-2 left-2 px-2 py-1 rounded-lg text-xs font-bold border ${getViralScoreColor(clip.viralScore)}`}>
                      {clip.viralScore} Score
                    </div>
                  </div>
                  
                  {/* Info */}
                  <div className="p-4 bg-[#12121a]">
                    <h4 className="font-medium text-white mb-1">{clip.title}</h4>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400 flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {clip.views} est.
                      </span>
                      <span className="text-cyan-400">
                        {Math.floor(clip.startTime / 60)}:{(clip.startTime % 60).toString().padStart(2, '0')} - {Math.floor(clip.endTime / 60)}:{(clip.endTime % 60).toString().padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="p-3 bg-cyan-500 rounded-lg hover:bg-cyan-400 transition-colors">
                      <Play className="w-5 h-5 text-black" />
                    </button>
                    <button className="p-3 bg-purple-500 rounded-lg hover:bg-purple-400 transition-colors">
                      <Download className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Export Options */}
            <div className="flex justify-end gap-4 pt-4">
              <GlowButton variant="secondary" size="md">
                Export All
              </GlowButton>
              <GlowButton variant="primary" size="md">
                <CheckCircle2 className="w-4 h-4" />
                Schedule to X
              </GlowButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}