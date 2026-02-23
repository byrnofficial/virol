'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Palette, 
  Sparkles, 
  Download,
  Image,
  Layout,
  Type,
  Shapes,
  Loader2,
  Copy,
  Check
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

const designTypes = [
  { id: 'social', name: 'Social Media', icon: Image, description: 'Instagram, X, LinkedIn posts' },
  { id: 'banner', name: 'Banner', icon: Layout, description: 'Website & blog headers' },
  { id: 'infographic', name: 'Infographic', icon: Shapes, description: 'Data visualizations' },
  { id: 'logo', name: 'Logo Concept', icon: Palette, description: 'Brand identity ideas' },
]

const stylePresets = [
  { id: 'modern', name: 'Modern', color: 'from-cyan-500 to-blue-600' },
  { id: 'minimal', name: 'Minimal', color: 'from-gray-400 to-gray-600' },
  { id: 'bold', name: 'Bold', color: 'from-purple-500 to-pink-600' },
  { id: 'retro', name: 'Retro', color: 'from-yellow-500 to-orange-600' },
]

export function VisualDesign() {
  const [selectedType, setSelectedType] = useState('social')
  const [selectedStyle, setSelectedStyle] = useState('modern')
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedDesigns, setGeneratedDesigns] = useState<string[]>([])

  const generateDesign = async () => {
    if (!prompt.trim()) return
    
    setIsGenerating(true)
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setGeneratedDesigns([
      'Design 1: Modern gradient with geometric shapes',
      'Design 2: Clean typography-focused layout',
      'Design 3: Bold color blocking with accent elements',
    ])
    setIsGenerating(false)
  }

  return (
    <div className="space-y-6">
      {/* Design Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {designTypes.map((type) => (
          <motion.button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              p-4 rounded-xl border transition-all text-left
              ${selectedType === type.id
                ? 'bg-pink-500/10 border-pink-500/50'
                : 'bg-[#12121a]/50 border-cyan-500/10 hover:border-cyan-500/30'
              }
            `}
          >
            <type.icon className={`w-6 h-6 mb-2 ${selectedType === type.id ? 'text-pink-400' : 'text-gray-400'}`} />
            <h3 className={`font-medium ${selectedType === type.id ? 'text-white' : 'text-gray-300'}`}>
              {type.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{type.description}</p>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <NeonCard glowColor="pink">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-600/20 flex items-center justify-center">
              <Palette className="w-5 h-5 text-pink-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">AI Design Studio</h3>
              <p className="text-sm text-gray-400">Generate graphics from text</p>
            </div>
          </div>

          {/* Style Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-3">Visual Style</label>
            <div className="grid grid-cols-2 gap-3">
              {stylePresets.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`
                    p-3 rounded-lg border transition-all flex items-center gap-3
                    ${selectedStyle === style.id
                      ? 'bg-pink-500/10 border-pink-500/50'
                      : 'bg-[#0a0a0f] border-cyan-500/10 hover:border-cyan-500/30'
                    }
                  `}
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${style.color}`} />
                  <span className={`text-sm font-medium ${selectedStyle === style.id ? 'text-white' : 'text-gray-400'}`}>
                    {style.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Describe your design
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A modern infographic showing AI marketing statistics with cyan and purple gradients..."
              className="input-cyber min-h-[120px] resize-none"
            />
          </div>

          <GlowButton
            onClick={generateDesign}
            disabled={isGenerating || !prompt.trim()}
            variant="secondary"
            size="lg"
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Design...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Design
              </>
            )}
          </GlowButton>
        </NeonCard>

        {/* Preview Panel */}
        <AnimatePresence>
          {generatedDesigns.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white">Generated Designs</h3>
              
              {generatedDesigns.map((design, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative rounded-xl overflow-hidden bg-[#12121a] border border-pink-500/20"
                >
                  {/* Design Preview Placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                    <div className="text-center">
                      <Palette className="w-12 h-12 text-pink-400 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">{design}</p>
                    </div>
                  </div>
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="p-3 bg-pink-500 rounded-lg hover:bg-pink-400 transition-colors">
                      <Download className="w-5 h-5 text-white" />
                    </button>
                    <button className="p-3 bg-purple-500 rounded-lg hover:bg-purple-400 transition-colors">
                      <Copy className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[300px] bg-[#12121a]/50 rounded-xl border border-dashed border-cyan-500/20">
              <div className="text-center">
                <Palette className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500">Your designs will appear here</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}