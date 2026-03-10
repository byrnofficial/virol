'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Image as ImageIcon,
  Wand2,
  Download,
  RefreshCw,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Zap
} from 'lucide-react'
import Link from 'next/link'

const thumbnailStyles = [
  { id: 'bold', name: 'Bold & Punchy', description: 'High contrast, big text, vibrant colors' },
  { id: 'minimal', name: 'Minimal Clean', description: 'Simple, elegant, lots of whitespace' },
  { id: 'reaction', name: 'Reaction Face', description: 'Expressive face, emotional hook' },
  { id: 'comparison', name: 'Before/After', description: 'Split screen transformation' },
  { id: 'list', name: 'Numbered List', description: '5 tips, 3 mistakes, etc.' },
  { id: 'mystery', name: 'Mystery/Question', description: 'Curiosity gap, question mark' }
]

const CREDIT_COST = 20

export default function ThumbnailExpressPage() {
  const [title, setTitle] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('bold')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedThumbnails, setGeneratedThumbnails] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [credits, setCredits] = useState(100)

  const handleGenerate = async () => {
    if (!title.trim()) {
      setError('Please enter a video title')
      return
    }
    
    if (credits < CREDIT_COST) {
      setError('Insufficient credits. Please purchase more credits to continue.')
      return
    }

    setIsGenerating(true)
    setError(null)

    try {
      const response = await fetch('/api/generate-thumbnail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          style: selectedStyle,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate thumbnails')
      }

      const data = await response.json()
      
      // Mock thumbnails for now - in production this would be real AI-generated images
      setGeneratedThumbnails([
        `https://placehold.co/600x400/22c55e/ffffff?text=${encodeURIComponent(title.slice(0, 20))}`,
        `https://placehold.co/600x400/16a34a/ffffff?text=${encodeURIComponent(title.slice(0, 20))}+V2`,
        `https://placehold.co/600x400/15803d/ffffff?text=${encodeURIComponent(title.slice(0, 20))}+V3`,
        `https://placehold.co/600x400/166534/ffffff?text=${encodeURIComponent(title.slice(0, 20))}+V4`,
      ])
      
      setCredits(prev => prev - CREDIT_COST)
    } catch (err: any) {
      setError(err.message || 'Failed to generate thumbnails')
    } finally {
      setIsGenerating(false)
    }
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
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
            <ImageIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display">Thumbnail Express</h1>
            <p className="text-gray-400">Create eye-catching thumbnails that get clicks</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-xl">
          <Zap className="w-5 h-5 text-green-400" />
          <span className="text-white font-medium">{credits}</span>
          <span className="text-gray-400 text-sm">credits</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left Panel - Input */}
        <div className="space-y-6">
          {/* Video Title */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
            <label className="block text-white font-medium mb-3">Video Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your video title..."
              className="w-full p-4 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:border-green-500 focus:outline-none"
            />
            <p className="text-gray-500 text-sm mt-2">We'll generate thumbnails based on this title</p>
          </div>

          {/* Style Selection */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
            <label className="block text-white font-medium mb-4">Choose Style</label>
            <div className="grid grid-cols-2 gap-3">
              {thumbnailStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedStyle === style.id
                      ? 'border-green-500 bg-green-500/10'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <p className="text-white font-medium text-sm">{style.name}</p>
                  <p className="text-gray-500 text-xs mt-1">{style.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-400 font-medium text-sm">{error}</p>
                <Link href="/app/settings?tab=billing" className="text-green-400 text-sm hover:underline">
                  Get more credits →
                </Link>
              </div>
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!title.trim() || isGenerating}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-medium hover:from-green-400 hover:to-green-500 transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Creating Magic...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Thumbnails ({CREDIT_COST} credits)
              </>
            )}
          </button>
        </div>

        {/* Right Panel - Preview */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6">
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-green-400" />
            Generated Thumbnails
          </h3>

          {generatedThumbnails.length === 0 ? (
            <div className="aspect-video bg-gray-800/50 rounded-xl flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-gray-700">
              <ImageIcon className="w-12 h-12 mb-3 opacity-50" />
              <p>Your thumbnails will appear here</p>
              <p className="text-sm mt-1">Enter a title and click generate</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {generatedThumbnails.map((thumb, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group"
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail variation ${i + 1}`}
                    className="w-full aspect-video object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2">
                    <button className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-gray-400 text-xs">Variation {i + 1}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Tips */}
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
            <h4 className="text-green-400 font-medium text-sm mb-2">💡 Thumbnail Tips</h4>
            <ul className="text-gray-400 text-xs space-y-1">
              <li>• Use high contrast for small screens</li>
              <li>• Keep text under 5 words</li>
              <li>• Faces get more clicks than objects</li>
              <li>• Test different colors and layouts</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
