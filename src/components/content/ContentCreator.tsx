'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FileText, 
  Sparkles, 
  Copy,
  Check,
  RefreshCw,
  Settings,
  BookOpen,
  Mail,
  MessageSquare,
  Hash,
  Loader2
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { NeonCard } from '@/components/ui/NeonCard'

const contentTypes = [
  { id: 'blog', name: 'Blog Post', icon: BookOpen, description: 'Long-form SEO-optimized articles' },
  { id: 'social', name: 'Social Media', icon: MessageSquare, description: 'Platform-specific posts' },
  { id: 'email', name: 'Email', icon: Mail, description: 'Newsletters & campaigns' },
  { id: 'ads', name: 'Ad Copy', icon: Hash, description: 'High-converting advertisements' },
]

const tones = [
  { id: 'professional', name: 'Professional' },
  { id: 'casual', name: 'Casual' },
  { id: 'witty', name: 'Witty' },
  { id: 'persuasive', name: 'Persuasive' },
  { id: 'educational', name: 'Educational' },
]

export function ContentCreator() {
  const [selectedType, setSelectedType] = useState('blog')
  const [selectedTone, setSelectedTone] = useState('professional')
  const [prompt, setPrompt] = useState('')
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateContent = async () => {
    if (!prompt.trim()) return
    
    setIsGenerating(true)
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const mockContent = `The Future of AI in Marketing: A Complete Guide

Artificial intelligence is revolutionizing how businesses approach marketing. From predictive analytics to automated content creation, AI tools are becoming indispensable for modern marketers.

## Key Benefits of AI Marketing

1. **Personalization at Scale**: AI can analyze vast amounts of customer data to deliver personalized experiences to millions of users simultaneously.

2. **Predictive Analytics**: Machine learning algorithms can forecast customer behavior, helping you stay ahead of trends.

3. **Automated Content Creation**: AI writing assistants can generate blog posts, social media updates, and email campaigns in seconds.

4. **Smart Ad Targeting**: AI optimizes ad spend by identifying the most valuable audiences and optimal timing.

## Getting Started

Implementing AI in your marketing strategy doesn't require a complete overhaul. Start with one area—perhaps email subject line optimization or social media scheduling—and expand from there.

The future belongs to marketers who embrace AI as a partner, not a replacement. By combining human creativity with machine efficiency, you can achieve results that were previously impossible.`

    setGeneratedContent(mockContent)
    setIsGenerating(false)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Content Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {contentTypes.map((type) => (
          <motion.button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              p-4 rounded-xl border transition-all text-left
              ${selectedType === type.id
                ? 'bg-cyan-500/10 border-cyan-500/50'
                : 'bg-[#12121a]/50 border-cyan-500/10 hover:border-cyan-500/30'
              }
            `}
          >
            <type.icon className={`w-6 h-6 mb-2 ${selectedType === type.id ? 'text-cyan-400' : 'text-gray-400'}`} />
            <h3 className={`font-medium ${selectedType === type.id ? 'text-white' : 'text-gray-300'}`}>
              {type.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{type.description}</p>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <NeonCard glowColor="cyan">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Content Generator</h3>
                <p className="text-sm text-gray-400">Describe what you want to create</p>
              </div>
            </div>
          </div>

          {/* Tone Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-3">Tone of Voice</label>
            <div className="flex flex-wrap gap-2">
              {tones.map((tone) => (
                <button
                  key={tone.id}
                  onClick={() => setSelectedTone(tone.id)}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${selectedTone === tone.id
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'bg-[#0a0a0f] text-gray-400 border border-cyan-500/10 hover:border-cyan-500/30'
                    }
                  `}
                >
                  {tone.name}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-2">
              What should we write about?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Write a blog post about the benefits of AI in marketing for small businesses..."
              className="input-cyber min-h-[150px] resize-none"
            />
          </div>

          {/* Generate Button */}
          <GlowButton
            onClick={generateContent}
            disabled={isGenerating || !prompt.trim()}
            variant="primary"
            size="lg"
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Content...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate with AI
              </>
            )}
          </GlowButton>
        </NeonCard>

        {/* Output Panel */}
        <AnimatePresence>
          {generatedContent && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <NeonCard glowColor="purple" className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-600/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Generated Content</h3>
                      <p className="text-sm text-gray-400">Ready to use or edit</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="p-2 hover:bg-purple-500/20 rounded-lg transition-colors text-purple-400"
                    >
                      {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={generateContent}
                      className="p-2 hover:bg-purple-500/20 rounded-lg transition-colors text-purple-400"
                    >
                      <RefreshCw className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="bg-[#0a0a0f] rounded-lg p-4 max-h-[400px] overflow-y-auto">
                  <div className="prose prose-invert prose-sm max-w-none">
                    {generatedContent.split('\n').map((line, index) => (
                      <p key={index} className="text-gray-300 mb-2">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                  <span>{generatedContent.split(' ').length} words</span>
                  <span>{generatedContent.length} characters</span>
                </div>
              </NeonCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}