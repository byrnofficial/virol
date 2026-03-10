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
  Info,
  Mic,
  Cpu,
  Upload,
  FileText
} from 'lucide-react'
import Link from 'next/link'
import { Sidebar } from '@/components/dashboard/Sidebar'

// Eleven Labs Voices
const elevenLabsVoices = [
  { id: 'XB0fDUnXU5powFXDhCwa', name: 'Charlotte', description: 'Calm, soothing female voice', accent: 'American' },
  { id: 'IKne3meq5aSn9XLyUdCD', name: 'Josh', description: 'Deep, authoritative male voice', accent: 'American' },
  { id: 'ZQe5CZNOzWyzPSCn5a3c', name: 'Emma', description: 'Bright, energetic female voice', accent: 'British' },
  { id: 'TxGEqnHWrfWFTfGW9XjX', name: 'James', description: 'Professional, warm male voice', accent: 'British' },
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', description: 'Conversational, friendly female', accent: 'American' },
  { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Domi', description: 'Soft, young female voice', accent: 'American' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella', description: 'Expressive, emotional female', accent: 'American' },
  { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni', description: 'Warm, friendly male voice', accent: 'American' },
]

// Kie.ai Models
const kieModels = [
  { id: 'nanobanana', name: 'Nano Banana', description: 'Fastest generation, good quality', speed: '30 sec' },
  { id: 'sora', name: 'Sora', description: 'High quality, best for cinematic', speed: '2-3 min' },
  { id: 'seedance', name: 'Seedance', description: 'Best motion quality', speed: '1-2 min' },
]

const creationOptions = [
  {
    id: 'ai-video',
    title: 'AI Video Generator',
    description: 'Create a complete short video from a text prompt using Kie.ai',
    icon: Wand2,
    color: 'from-green-500 to-teal-500',
    credits: 100,
    popular: true
  },
  {
    id: 'script-to-video',
    title: 'Script to Video',
    description: 'Upload your script and generate visuals with voiceover',
    icon: FileText,
    color: 'from-blue-500 to-cyan-500',
    credits: 75
  },
  {
    id: 'upload',
    title: 'Upload Video',
    description: 'Upload and enhance your existing video',
    icon: Upload,
    color: 'from-purple-500 to-pink-500',
    credits: 25
  }
]

export default function CreateShortPage() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [step, setStep] = useState(1)
  
  // Voice and Model states
  const [selectedVoice, setSelectedVoice] = useState(elevenLabsVoices[0].id)
  const [selectedModel, setSelectedModel] = useState(kieModels[0].id)
  const [script, setScript] = useState('')
  const [useVoiceover, setUseVoiceover] = useState(true)

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    
    try {
      // Call the API to generate the short
      const response = await fetch('/api/generate-short', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          script: script || undefined,
          voiceId: useVoiceover ? selectedVoice : undefined,
          model: selectedModel,
          generationType: selectedOption,
        }),
      })
      
      if (response.ok) {
        setStep(2)
      } else {
        console.error('Generation failed')
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        <div className="p-6 max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link href="/app" className="text-neutral-500 hover:text-white text-sm mb-4 inline-block transition-colors">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-medium text-white mb-2">Create YouTube Short</h1>
            <p className="text-neutral-400">Choose how you want to create your viral short video</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-4 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step >= s ? 'bg-green-500 text-white' : 'bg-neutral-800 text-neutral-500'
                }`}>
                  {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                <span className={`text-sm ${step >= s ? 'text-white' : 'text-neutral-500'}`}>
                  {s === 1 ? 'Choose Method' : s === 2 ? 'Configure' : 'Export'}
                </span>
                {s < 3 && <div className="w-8 h-px bg-neutral-800 ml-2" />}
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
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-white/10 bg-neutral-900/40 hover:border-white/20'
                    }`}
                  >
                    {option.popular && (
                      <span className="absolute -top-3 left-4 px-3 py-1 bg-green-500 text-black text-xs font-medium rounded-full">
                        Most Popular
                      </span>
                    )}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-4`}>
                      <option.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">{option.title}</h3>
                    <p className="text-neutral-400 text-sm mb-4">{option.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-green-400 text-sm font-medium">{option.credits} credits</span>
                      {selectedOption === option.id && (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Configuration Section */}
              {selectedOption && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Prompt Input */}
                  <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Info className="w-5 h-5 text-green-400" />
                      <span className="text-white font-medium">Describe your short video</span>
                    </div>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Example: A motivational video about overcoming procrastination, featuring a person working at a desk with cinematic lighting, upbeat background music, and text overlays with powerful quotes..."
                      className="w-full h-32 p-4 bg-[#050505] border border-white/10 rounded-xl text-white placeholder-neutral-600 focus:border-green-500 focus:outline-none resize-none mb-4"
                    />
                  </div>

                  {/* Kie.ai Model Selection */}
                  <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Cpu className="w-5 h-5 text-green-400" />
                      <span className="text-white font-medium">AI Model</span>
                      <span className="text-xs text-neutral-500 ml-2">Powered by Kie.ai</span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-3">
                      {kieModels.map((model) => (
                        <button
                          key={model.id}
                          onClick={() => setSelectedModel(model.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            selectedModel === model.id
                              ? 'border-green-500 bg-green-500/10'
                              : 'border-white/10 hover:border-white/20'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white font-medium">{model.name}</span>
                            {selectedModel === model.id && (
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                            )}
                          </div>
                          <p className="text-neutral-400 text-sm">{model.description}</p>
                          <span className="text-xs text-green-400 mt-2 inline-block">~{model.speed}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Voiceover Section */}
                  <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Mic className="w-5 h-5 text-green-400" />
                        <span className="text-white font-medium">Voiceover</span>
                        <span className="text-xs text-neutral-500 ml-2">Powered by Eleven Labs</span>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={useVoiceover}
                          onChange={(e) => setUseVoiceover(e.target.checked)}
                          className="w-4 h-4 rounded border-white/20 bg-transparent text-green-500 focus:ring-green-500"
                        />
                        <span className="text-sm text-neutral-400">Enable voiceover</span>
                      </label>
                    </div>
                    
                    {useVoiceover && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-4"
                      >
                        <div className="grid md:grid-cols-2 gap-3">
                          {elevenLabsVoices.map((voice) => (
                            <button
                              key={voice.id}
                              onClick={() => setSelectedVoice(voice.id)}
                              className={`p-3 rounded-xl border text-left transition-all ${
                                selectedVoice === voice.id
                                  ? 'border-green-500 bg-green-500/10'
                                  : 'border-white/10 hover:border-white/20'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="text-white font-medium block">{voice.name}</span>
                                  <span className="text-neutral-500 text-xs">{voice.accent} • {voice.description}</span>
                                </div>
                                {selectedVoice === voice.id && (
                                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Script Section (for Script to Video) */}
                  {selectedOption === 'script-to-video' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6"
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <FileText className="w-5 h-5 text-green-400" />
                        <span className="text-white font-medium">Your Script</span>
                      </div>
                      <textarea
                        value={script}
                        onChange={(e) => setScript(e.target.value)}
                        placeholder="Paste your script here. Our AI will generate visuals to match your words..."
                        className="w-full h-40 p-4 bg-[#050505] border border-white/10 rounded-xl text-white placeholder-neutral-600 focus:border-green-500 focus:outline-none resize-none"
                      />
                    </motion.div>
                  )}

                  {/* Generate Button */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center gap-4 text-sm text-neutral-500">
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
                      className="flex items-center gap-2 px-6 py-3 bg-green-500 text-black rounded-xl font-medium hover:bg-green-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
              <div className="mt-8 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                <h4 className="text-green-400 font-medium mb-2">💡 Pro Tips for Viral Shorts</h4>
                <ul className="text-neutral-400 text-sm space-y-1">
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
              <div className="w-20 h-20 mx-auto rounded-full bg-green-500 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-black" />
              </div>
              <h2 className="text-2xl font-medium text-white mb-2">Video Generated!</h2>
              <p className="text-neutral-400 mb-6">Your short video is ready for editing and export</p>
              <div className="flex justify-center gap-4">
                <button className="px-6 py-3 bg-neutral-900 border border-white/10 text-white rounded-xl hover:bg-neutral-800 transition-colors">
                  Edit Video
                </button>
                <Link href="/app/shorts/thumbnail">
                  <button className="px-6 py-3 bg-green-500 text-black rounded-xl hover:bg-green-400 transition-all">
                    Create Thumbnail
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
