'use client'

import { motion } from 'framer-motion'
import { 
  Image as ImageIcon, 
  Wand2, 
  Download,
  RefreshCw,
  Type,
  Palette,
  Sparkles,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Upload
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'

const styles = [
  { id: 'bold', name: 'Bold Text', description: 'High contrast with big text', color: 'from-red-500 to-orange-500' },
  { id: 'minimal', name: 'Minimal', description: 'Clean and simple design', color: 'from-blue-500 to-cyan-500' },
  { id: 'cinematic', name: 'Cinematic', description: 'Movie poster style', color: 'from-purple-500 to-pink-500' },
  { id: 'vibrant', name: 'Vibrant', description: 'Bright and eye-catching', color: 'from-yellow-500 to-green-500' },
]

export default function ThumbnailExpressPage() {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('bold')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedThumbnails, setGeneratedThumbnails] = useState<string[]>([])
  const [selectedThumbnail, setSelectedThumbnail] = useState<number | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    
    // Simulate generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setGeneratedThumbnails(['thumb1', 'thumb2', 'thumb3', 'thumb4'])
    setIsGenerating(false)
  }

  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        <div className="p-6 max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link href="/app" className="text-neutral-500 hover:text-white text-sm mb-4 inline-block transition-colors">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-medium text-white mb-2">Thumbnail Express</h1>
            <p className="text-neutral-400">Generate eye-catching thumbnails for your videos in seconds</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Panel - Controls */}
            <div className="space-y-6">
              {/* Prompt Input */}
              <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
                <label className="flex items-center gap-2 text-white font-medium mb-4">
                  <Type className="w-5 h-5 text-green-400" />
                  Describe your thumbnail
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Example: A fitness coach doing a push-up with dramatic lighting, bold text '5 MIN WORKOUT', energetic red and orange colors..."
                  className="w-full h-32 p-4 bg-[#050505] border border-white/10 rounded-xl text-white placeholder-neutral-600 focus:border-green-500 focus:outline-none resize-none mb-4"
                />
              </div>

              {/* Style Selection */}
              <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
                <label className="flex items-center gap-2 text-white font-medium mb-4">
                  <Palette className="w-5 h-5 text-green-400" />
                  Choose a style
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {styles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedStyle === style.id
                          ? 'border-green-500 bg-green-500/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${style.color} mb-3`} />
                      <p className="text-white font-medium text-sm">{style.name}</p>
                      <p className="text-neutral-400 text-xs">{style.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Options */}
              <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
                <label className="flex items-center gap-2 text-white font-medium mb-4">
                  <Sparkles className="w-5 h-5 text-green-400" />
                  Text Options
                </label>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-neutral-400 mb-2 block">Main Text</label>
                    <input
                      type="text"
                      placeholder="Enter thumbnail text..."
                      className="w-full px-4 py-3 bg-[#050505] border border-white/10 rounded-xl text-white placeholder-neutral-600 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-neutral-400 mb-2 block">Subtitle (Optional)</label>
                    <input
                      type="text"
                      placeholder="Add a subtitle..."
                      className="w-full px-4 py-3 bg-[#050505] border border-white/10 rounded-xl text-white placeholder-neutral-600 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-black rounded-xl font-medium hover:bg-green-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Thumbnails...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    Generate Thumbnails
                    <span className="text-sm opacity-70">(25 credits)</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Panel - Preview */}
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-green-400" />
                Generated Thumbnails
              </h3>

              {generatedThumbnails.length === 0 ? (
                <div className="aspect-video bg-[#050505] border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                    <ImageIcon className="w-8 h-8 text-green-400" />
                  </div>
                  <p className="text-neutral-400 text-center">
                    Your generated thumbnails will appear here
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {generatedThumbnails.map((_, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setSelectedThumbnail(index)}
                      className={`aspect-video bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-xl overflow-hidden cursor-pointer border-2 transition-all relative ${
                        selectedThumbnail === index
                          ? 'border-green-500'
                          : 'border-transparent hover:border-white/20'
                      }`}
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-12 h-12 text-neutral-600" />
                      </div>
                      {selectedThumbnail === index && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-black" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {generatedThumbnails.length > 0 && (
                <div className="mt-6 space-y-3">
                  <button
                    disabled={selectedThumbnail === null}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-black rounded-xl font-medium hover:bg-green-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="w-5 h-5" />
                    Download Selected
                  </button>
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-neutral-900 border border-white/10 text-white rounded-xl font-medium hover:bg-neutral-800 transition-all disabled:opacity-50"
                  >
                    <RefreshCw className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
                    Generate More
                  </button>
                </div>
              )}

              {/* Tips */}
              <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                <h4 className="text-green-400 font-medium mb-2 text-sm">💡 Thumbnail Best Practices</h4>
                <ul className="text-neutral-400 text-xs space-y-1">
                  <li>• Use high contrast colors for text visibility</li>
                  <li>• Keep text under 5 words for maximum impact</li>
                  <li>• Include a human face for better engagement</li>
                  <li>• Use 1280x720 resolution for best quality</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
