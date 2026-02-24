'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Video, 
  Wand2, 
  Type, 
  Image as ImageIcon,
  Sparkles,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Info
} from 'lucide-react'
import Link from 'next/link'

const creationOptions = [
  {
    id: 'ai-video',
    title: 'AI Video Generator',
    description: 'Create a complete short video from a text prompt',
    icon: Wand2,
    color: 'from-purple-500 to-pink-500',
    credits: 100,
    popular: true
  },
  {
    id: 'script-to-video',
    title: 'Script to Video',
    description: 'Upload your script and generate visuals',
    icon: Video,
    color: 'from-blue-500 to-cyan-500',
    credits: 75
  },
  {
    id: 'template',
    title: 'Use Template',
    description: 'Start with a viral short template',
    icon: Sparkles,
    color: 'from-orange-500 to-amber-500',
    credits: 50
  }
]

export default function CreateShortPage() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [step, setStep] = useState(1)

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    // Simulate generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsGenerating(false)
    setStep(2)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/app" className="text-gray-500 hover:text-white text-sm mb-4 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Create YouTube Short</h1>
          <p className="text-gray-400">Choose how you want to create your viral short video</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= s ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-500'
              }`}>
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              <span className={`text-sm ${step >= s ? 'text-white' : 'text-gray-500'}`}>
                {s === 1 ? 'Choose Method' : s === 2 ? 'Generate' : 'Export'}
              </span>
              {s < 3 && <div className="w-8 h-px bg-gray-800 ml-2" />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <>
            {/* Creation Options */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {creationOptions.map((option) => (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedOption(option.id)}
                  className={`relative p-6 rounded-2xl border text-left transition-all ${
                    selectedOption === option.id
                      ? 'border-orange-500 bg-orange-500/10'
                      : 'border-gray-800 bg-[#12121a] hover:border-gray-700'
                  }`}
                >
                  {option.popular && (
                    <span className="absolute -top-3 left-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-medium rounded-full">
                      Most Popular
                    </span>
                  )}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-4`}>
                    <option.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{option.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{option.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-400 text-sm font-medium">{option.credits} credits</span>
                    {selectedOption === option.id && (
                      <CheckCircle2 className="w-5 h-5 text-orange-500" />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Prompt Input */}
            {selectedOption && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#12121a] border border-gray-800 rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Info className="w-5 h-5 text-orange-400" />
                  <span className="text-white font-medium">Describe your short video</span>
                </div>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Example: A motivational video about overcoming procrastination, featuring a person working at a desk with cinematic lighting, upbeat background music, and text overlays with powerful quotes..."
                  className="w-full h-32 p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none resize-none mb-4"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Type className="w-4 h-4" />
                      AI will generate script
                    </span>
                    <span className="flex items-center gap-1">
                      <ImageIcon className="w-4 h-4" />
                      Auto-select visuals
                    </span>
                  </div>
                  <button
                    onClick={handleGenerate}
                    disabled={!prompt.trim() || isGenerating}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        Generate Short
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Tips */}
            <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <h4 className="text-blue-400 font-medium mb-2">💡 Pro Tips for Viral Shorts</h4>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• Keep it under 60 seconds for maximum retention</li>
                <li>• Start with a hook in the first 3 seconds</li>
                <li>• Use trending audio and visual styles</li>
                <li>• Add captions - 85% watch without sound</li>
              </ul>
            </div>
          </>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Video Generated!</h2>
            <p className="text-gray-400 mb-6">Your short video is ready for editing and export</p>
            <div className="flex justify-center gap-4">
              <button className="px-6 py-3 bg-[#12121a] border border-gray-800 text-white rounded-xl hover:bg-gray-800 transition-colors">
                Edit Video
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all">
                Create Thumbnail
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
