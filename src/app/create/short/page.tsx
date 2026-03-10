'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  Video, 
  Mic, 
  Image as ImageIcon, 
  Upload,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Play,
  Loader2,
  Wand2,
  ArrowUpRight,
  Youtube,
  Instagram
} from 'lucide-react'
import Link from 'next/link'
import { useCredits } from '@/hooks/useCredits'
import { KIE_CREDIT_COSTS } from '@/lib/kie'

// Avatar Guide Component
function AvatarGuide({ message, step }: { message: string; step: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-4 mb-8"
    >
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-[#0a0a0a] flex items-center justify-center"
        >
          <div className="w-2 h-2 bg-white rounded-full" />
        </motion.div>
      </div>
      <div className="flex-1 bg-[#12121a] border border-gray-800 rounded-2xl p-5 relative">
        <div className="absolute -left-2 top-6 w-4 h-4 bg-[#12121a] border-l border-b border-gray-800 transform rotate-45" />
        <p className="text-white text-lg leading-relaxed">{message}</p>
        <p className="text-orange-400 text-sm mt-2">Step {step} of 5</p>
      </div>
    </motion.div>
  )
}

// Step 1: Concept/Idea
function StepConcept({ concept, setConcept, onNext }: { 
  concept: string; 
  setConcept: (c: string) => void;
  onNext: () => void;
}) {
  const suggestions = [
    "A day in my life as a developer",
    "5 productivity hacks that changed everything",
    "React vs Vue in 60 seconds",
    "How I made $10K from one video",
    "Morning routine for success"
  ]

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-white font-medium mb-3">What's your video about?</label>
        <textarea
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          placeholder="Describe your video idea in a few words..."
          className="w-full h-32 p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none resize-none"
        />
      </div>

      <div>
        <p className="text-gray-400 text-sm mb-3">Or choose a suggestion:</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => setConcept(s)}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-full text-sm transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={!concept.trim()}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50"
      >
        Continue to Script
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  )
}

// Step 2: Script Generation
function StepScript({ concept, script, setScript, onNext, onBack }: {
  concept: string;
  script: string;
  setScript: (s: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [isGenerating, setIsGenerating] = useState(false)
  const { hasEnoughCredits, deductCredits } = useCredits()
  const [error, setError] = useState<string | null>(null)

  const generateScript = async () => {
    if (!hasEnoughCredits(5)) {
      setError('Insufficient credits. Need 5 credits to generate script.')
      return
    }

    setIsGenerating(true)
    setError(null)

    const deducted = await deductCredits(5, 'Script Generation')
    if (!deducted) {
      setError('Failed to deduct credits.')
      setIsGenerating(false)
      return
    }

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setScript(`[HOOK - 0-3s]
"${concept} - this will blow your mind!"

[VALUE - 3-30s]
Let me break this down for you. First, you need to understand that ${concept.toLowerCase()} isn't just about luck - it's about strategy.

The key is consistency. Show up every day, create value, and engage with your audience genuinely.

[CTA - 30-60s]
Drop a 🔥 if you found this helpful! Follow for more tips like this every day.

#viral #contentcreator #growth`)

    setIsGenerating(false)
  }

  return (
    <div className="space-y-6">
      {!script ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
            <Wand2 className="w-10 h-10 text-orange-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Generate AI Script</h3>
          <p className="text-gray-400 mb-6">We'll create a viral script based on your concept</p>
          
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            onClick={generateScript}
            disabled={isGenerating}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50 flex items-center gap-2 mx-auto"
          >
            {isGenerating ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Generating...</>
            ) : (
              <><Sparkles className="w-5 h-5" /> Generate Script (5 credits)</>
            )}
          </button>
        </div>
      ) : (
        <>
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-5">
            <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed">
              {script}
            </pre>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setScript('')}
              className="px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              Regenerate
            </button>
            <button
              onClick={onNext}
              className="flex-[2] flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-colors"
            >
              Continue to Voiceover
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

// Step 3: Voiceover
function StepVoiceover({ script, voiceoverUrl, setVoiceoverUrl, onNext, onBack }: {
  script: string;
  voiceoverUrl: string;
  setVoiceoverUrl: (url: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [isGenerating, setIsGenerating] = useState(false)
  const { hasEnoughCredits, deductCredits } = useCredits()
  const [error, setError] = useState<string | null>(null)

  const generateVoiceover = async () => {
    if (!hasEnoughCredits(KIE_CREDIT_COSTS.voiceover)) {
      setError(`Insufficient credits. Need ${KIE_CREDIT_COSTS.voiceover} credits.`)
      return
    }

    setIsGenerating(true)
    setError(null)

    const deducted = await deductCredits(KIE_CREDIT_COSTS.voiceover, 'Voiceover Generation')
    if (!deducted) {
      setError('Failed to deduct credits.')
      setIsGenerating(false)
      return
    }

    // Simulate generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    setVoiceoverUrl('https://example.com/voiceover.mp3')
    setIsGenerating(false)
  }

  return (
    <div className="space-y-6">
      {!voiceoverUrl ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
            <Mic className="w-10 h-10 text-orange-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Generate AI Voiceover</h3>
          <p className="text-gray-400 mb-6">Professional voiceover for your script</p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            onClick={generateVoiceover}
            disabled={isGenerating}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50 flex items-center gap-2 mx-auto"
          >
            {isGenerating ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Generating...</>
            ) : (
              <><Mic className="w-5 h-5" /> Generate Voiceover ({KIE_CREDIT_COSTS.voiceover} credits)</>
            )}
          </button>
        </div>
      ) : (
        <>
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-6">
            <audio controls className="w-full">
              <source src={voiceoverUrl} type="audio/mpeg" />
            </audio>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setVoiceoverUrl('')}
              className="px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              Regenerate
            </button>
            <button
              onClick={onNext}
              className="flex-[2] flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-colors"
            >
              Continue to Video
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

// Step 4: Video Generation (Kie.ai)
function StepVideo({ concept, videoUrl, setVideoUrl, onNext, onBack }: {
  concept: string;
  videoUrl: string;
  setVideoUrl: (url: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const { hasEnoughCredits, deductCredits } = useCredits()
  const [error, setError] = useState<string | null>(null)

  const generateVideo = async () => {
    if (!hasEnoughCredits(KIE_CREDIT_COSTS.videoGeneration)) {
      setError(`Insufficient credits. Need ${KIE_CREDIT_COSTS.videoGeneration} credits.`)
      return
    }

    setIsGenerating(true)
    setProgress(0)
    setError(null)

    const deducted = await deductCredits(KIE_CREDIT_COSTS.videoGeneration, 'Video Generation')
    if (!deducted) {
      setError('Failed to deduct credits.')
      setIsGenerating(false)
      return
    }

    // Simulate progress
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setVideoUrl('https://example.com/video.mp4')
          setIsGenerating(false)
          return 100
        }
        return p + 10
      })
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {!videoUrl ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
            <Video className="w-10 h-10 text-orange-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Generate AI Video</h3>
          <p className="text-gray-400 mb-2">Powered by Kie.ai</p>
          <p className="text-gray-500 text-sm mb-6">Creates a 15-second vertical video based on your concept</p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          {isGenerating ? (
            <div className="max-w-xs mx-auto">
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden mb-3">
                <motion.div 
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-gray-400 text-sm">Generating video... {progress}%</p>
            </div>
          ) : (
            <button
              onClick={generateVideo}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all flex items-center gap-2 mx-auto"
            >
              <Video className="w-5 h-5" /> 
              Generate Video ({KIE_CREDIT_COSTS.videoGeneration} credits)
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="aspect-[9/16] max-w-sm mx-auto bg-[#0a0a0a] border border-gray-800 rounded-xl overflow-hidden">
            <video 
              src={videoUrl} 
              controls 
              className="w-full h-full object-cover"
              poster="/video-placeholder.png"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => { setVideoUrl(''); setProgress(0); }}
              className="px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              Regenerate
            </button>
            <button
              onClick={onNext}
              className="flex-[2] flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-colors"
            >
              Continue to Thumbnail
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

// Step 5: Thumbnail & Publish
function StepThumbnailAndPublish({ concept, onBack, onComplete }: {
  concept: string;
  onBack: () => void;
  onComplete: () => void;
}) {
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [title, setTitle] = useState(concept)
  const [isGeneratingThumb, setIsGeneratingThumb] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const { hasEnoughCredits, deductCredits } = useCredits()

  const generateThumbnail = async () => {
    if (!hasEnoughCredits(10)) {
      return
    }

    setIsGeneratingThumb(true)
    await deductCredits(10, 'Thumbnail Generation')
    
    // Simulate
    await new Promise(resolve => setTimeout(resolve, 2000))
    setThumbnailUrl('https://example.com/thumbnail.jpg')
    setIsGeneratingThumb(false)
  }

  const publish = async (platform: 'youtube' | 'instagram') => {
    setIsPublishing(true)
    // Simulate publish
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsPublishing(false)
    onComplete()
  }

  return (
    <div className="space-y-6">
      {/* Thumbnail */}
      <div>
        <label className="block text-white font-medium mb-3">Video Thumbnail</label>
        {!thumbnailUrl ? (
          <button
            onClick={generateThumbnail}
            disabled={isGeneratingThumb}
            className="w-full h-40 border-2 border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center text-gray-500 hover:border-orange-500/50 hover:text-orange-400 transition-colors"
          >
            {isGeneratingThumb ? (
              <><Loader2 className="w-8 h-8 animate-spin mb-2" /> Generating...</>
            ) : (
              <><ImageIcon className="w-8 h-8 mb-2" /> Generate Thumbnail (10 credits)</>
            )}
          </button>
        ) : (
          <div className="aspect-video rounded-xl overflow-hidden border border-gray-800">
            <img src={thumbnailUrl} alt="Thumbnail" className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      {/* Title */}
      <div>
        <label className="block text-white font-medium mb-3">Video Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none"
        />
      </div>

      {/* Publish Options */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => publish('youtube')}
          disabled={isPublishing || !thumbnailUrl}
          className="flex items-center justify-center gap-2 px-6 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          <Youtube className="w-5 h-5" />
          {isPublishing ? 'Publishing...' : 'Publish to YouTube'}
        </button>
        <button
          onClick={() => publish('instagram')}
          disabled={isPublishing || !thumbnailUrl}
          className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          <Instagram className="w-5 h-5" />
          {isPublishing ? 'Publishing...' : 'Publish to Instagram'}
        </button>
      </div>

      <button
        onClick={onBack}
        className="w-full px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors"
      >
        Back
      </button>
    </div>
  )
}

// Main Page Component
export default function CreateShortPage() {
  const [step, setStep] = useState(1)
  const [concept, setConcept] = useState('')
  const [script, setScript] = useState('')
  const [voiceoverUrl, setVoiceoverUrl] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  const avatarMessages: Record<number, string> = {
    1: "Hi! I'm your AI guide. Let's create an amazing short video together. First, tell me what your video is about!",
    2: "Great concept! Now I'll generate a viral script that hooks viewers and keeps them watching until the end.",
    3: "Perfect script! Now let's add a professional AI voiceover to bring your words to life.",
    4: "Excellent! Now for the magic - I'll generate a stunning AI video using Kie.ai based on your concept.",
    5: "Almost done! Let's create an eye-catching thumbnail and publish your masterpiece."
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] p-6 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 className="w-12 h-12 text-green-400" />
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-4">Video Published!</h2>
          <p className="text-gray-400 mb-8">Your short video has been created and is ready to go viral!</p>
          <div className="flex gap-4">
            <Link href="/app" className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-colors">
              Go to Dashboard
            </Link>
            <button 
              onClick={() => window.location.reload()} 
              className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-colors"
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-orange-500 to-amber-500"
              initial={{ width: 0 }}
              animate={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-gray-500">Concept</span>
            <span className="text-gray-500">Script</span>
            <span className="text-gray-500">Voice</span>
            <span className="text-gray-500">Video</span>
            <span className="text-gray-500">Publish</span>
          </div>
        </div>

        {/* Avatar Guide */}
        <AvatarGuide message={avatarMessages[step]} step={step} />

        {/* Step Content */}
        <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <StepConcept 
                  concept={concept} 
                  setConcept={setConcept} 
                  onNext={() => setStep(2)} 
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <StepScript
                  concept={concept}
                  script={script}
                  setScript={setScript}
                  onNext={() => setStep(3)}
                  onBack={() => setStep(1)}
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <StepVoiceover
                  script={script}
                  voiceoverUrl={voiceoverUrl}
                  setVoiceoverUrl={setVoiceoverUrl}
                  onNext={() => setStep(4)}
                  onBack={() => setStep(2)}
                />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <StepVideo
                  concept={concept}
                  videoUrl={videoUrl}
                  setVideoUrl={setVideoUrl}
                  onNext={() => setStep(5)}
                  onBack={() => setStep(3)}
                />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <StepThumbnailAndPublish
                  concept={concept}
                  onBack={() => setStep(4)}
                  onComplete={() => setIsComplete(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Credit Info */}
        <div className="mt-6 p-4 bg-gray-800/50 rounded-xl">
          <p className="text-gray-400 text-sm text-center">
            Total estimated cost: <span className="text-orange-400 font-medium">50 credits</span> 
            (Script: 5 + Voice: 5 + Video: 30 + Thumbnail: 10)
          </p>
        </div>
      </div>
    </div>
  )
}
