'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Wand2, 
  Image, 
  Film, 
  Sparkles,
  Download,
  Plus,
  Loader2,
  Play,
  Clock
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

interface BRollClip {
  id: string
  prompt: string
  duration: number
  style: string
  thumbnail: string
  status: 'generating' | 'completed' | 'failed'
  progress: number
}

const styleOptions = [
  { id: 'cinematic', name: 'Cinematic', icon: Film },
  { id: 'animated', name: 'Animated', icon: Sparkles },
  { id: 'stock', name: 'Stock Footage', icon: Image },
  { id: 'abstract', name: 'Abstract', icon: Wand2 },
]

export function BRollGenerator() {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('cinematic')
  const [duration, setDuration] = useState(5)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedClips, setGeneratedClips] = useState<BRollClip[]>([])

  const generateBRoll = async () => {
    if (!prompt.trim()) return
    
    setIsGenerating(true)
    
    // Simulate generation with progress
    const newClip: BRollClip = {
      id: Date.now().toString(),
      prompt,
      duration,
      style: selectedStyle,
      thumbnail: '',
      status: 'generating',
      progress: 0,
    }
    
    setGeneratedClips(prev => [newClip, ...prev])
    setPrompt('')
    
    // Simulate progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setGeneratedClips(prev => 
        prev.map(clip => 
          clip.id === newClip.id 
            ? { ...clip, progress: i }
            : clip
        )
      )
    }
    
    // Complete
    setGeneratedClips(prev => 
      prev.map(clip => 
        clip.id === newClip.id 
          ? { ...clip, status: 'completed', thumbnail: '/api/placeholder/400/225' }
          : clip
      )
    )
    
    setIsGenerating(false)
  }

  return (
    <div className="space-y-6">
      {/* Generation Panel */}
      <NeonCard glowColor="purple">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-600/20 flex items-center justify-center">
            <Wand2 className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">AI B-Roll Generator</h3>
            <p className="text-sm text-gray-400">Create custom footage from text descriptions</p>
          </div>
        </div>

        {/* Prompt Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Describe your B-roll footage
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Aerial drone shot of a modern city skyline at sunset with warm golden lighting..."
            className="input-cyber min-h-[100px] resize-none"
          />
        </div>

        {/* Style Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-3">
            Visual Style
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {styleOptions.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`
                  flex items-center gap-2 p-3 rounded-lg border transition-all
                  ${selectedStyle === style.id
                    ? 'bg-purple-500/20 border-purple-500/50 text-purple-400'
                    : 'bg-[#0a0a0f] border-cyan-500/10 text-gray-400 hover:border-cyan-500/30'
                  }
                `}
              >
                <style.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{style.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Duration Slider */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">Duration</label>
            <span className="text-sm text-purple-400 font-medium">{duration} seconds</span>
          </div>
          <input
            type="range"
            min={3}
            max={15}
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>3s</span>
            <span>15s</span>
          </div>
        </div>

        {/* Generate Button */}
        <GlowButton
          onClick={generateBRoll}
          disabled={isGenerating || !prompt.trim()}
          variant="secondary"
          size="lg"
          className="w-full"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating B-Roll...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate B-Roll
            </>
          )}
        </GlowButton>
      </NeonCard>

      {/* Generated Clips */}
      <AnimatePresence>
        {generatedClips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Generated B-Roll ({generatedClips.length})
              </h3>
              <button className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1">
                <Plus className="w-4 h-4" />
                Add to Library
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {generatedClips.map((clip, index) => (
                <motion.div
                  key={clip.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative rounded-xl overflow-hidden bg-[#12121a] border border-purple-500/20 hover:border-purple-500/50 transition-all"
                >
                  {/* Preview Area */}
                  <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-pink-600/20 relative">
                    {clip.status === 'generating' ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <Loader2 className="w-8 h-8 text-purple-400 animate-spin mb-2" />
                        <span className="text-sm text-purple-400">{clip.progress}%</span>
                        <div className="w-32 h-1 bg-gray-800 rounded-full mt-2 overflow-hidden">
                          <motion.div
                            className="h-full bg-purple-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${clip.progress}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Play className="w-12 h-12 text-white/50 group-hover:text-white group-hover:scale-110 transition-all" />
                        </div>
                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {clip.duration}s
                        </div>
                      </>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="text-sm text-gray-300 line-clamp-2 mb-2">{clip.prompt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-purple-400 capitalize">{clip.style}</span>
                      {clip.status === 'completed' && (
                        <button className="p-2 hover:bg-purple-500/20 rounded-lg transition-colors">
                          <Download className="w-4 h-4 text-purple-400" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}