'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Wand2, 
  Sparkles,
  ArrowRight,
  Loader2,
  Video,
  RefreshCw,
  Play,
  CheckCircle2,
  Clock,
  Zap,
  Download,
  Edit3,
  AlertCircle,
  Wifi,
  WifiOff,
  Server,
  Shield,
  ChevronDown,
  ChevronUp,
  Info,
  Music,
  Scissors,
  Timer,
  Film,
  Volume2,
  Upload,
  Link as LinkIcon,
  Type,
  Gauge
} from 'lucide-react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { PageWrapper } from '@/components/dashboard/PageWrapper'

// Duration options with precise timing
const durationOptions = [
  { id: 15, label: '15s', desc: 'Ultra hook', beats: 3, frameRate: 30 },
  { id: 30, label: '30s', desc: 'Quick story', beats: 5, frameRate: 30 },
  { id: 60, label: '60s', desc: 'Full tale', beats: 8, frameRate: 30 },
  { id: 90, label: '90s', desc: 'Deep dive', beats: 12, frameRate: 30 },
]

// Enhanced style options including Zack D Films styles
const styleOptions = [
  { 
    id: 'zack-d-classic', 
    label: 'Zack D Classic', 
    desc: 'Dark, mysterious, fast cuts',
    emoji: '🎬',
    cutSpeed: 'fast',
    lighting: 'dramatic',
    music: 'intense',
    characteristics: ['Quick cuts 1-2s', 'Dark atmosphere', 'Tension building', 'Satisfying payoff']
  },
  { 
    id: 'zack-d-horror', 
    label: 'Zack D Horror', 
    desc: 'Creepy, unsettling, jump scares',
    emoji: '👻',
    cutSpeed: 'varied',
    lighting: 'low-key',
    music: 'suspense',
    characteristics: ['Slow build', 'Sudden cuts', 'Creepy atmosphere', 'Shocking reveal']
  },
  { 
    id: 'zack-d-action', 
    label: 'Zack D Action', 
    desc: 'Fast-paced, energetic, dynamic',
    emoji: '💥',
    cutSpeed: 'very-fast',
    lighting: 'high-contrast',
    music: 'epic',
    characteristics: ['Rapid cuts <1s', 'Motion blur', 'Intense pacing', 'Epic conclusion']
  },
  { 
    id: 'zack-d-mystery', 
    label: 'Zack D Mystery', 
    desc: 'Intriguing, puzzling, reveals',
    emoji: '🔍',
    cutSpeed: 'medium',
    lighting: 'moody',
    music: 'intrigue',
    characteristics: ['Questions posed', 'Clues shown', 'Suspense build', 'Mind-blowing reveal']
  },
  { 
    id: 'cinematic', 
    label: 'Cinematic', 
    desc: 'Movie-like quality',
    emoji: '🎭',
    cutSpeed: 'medium',
    lighting: 'professional',
    music: 'orchestral',
    characteristics: ['Smooth transitions', 'Professional lighting', 'Story-driven', 'Emotional impact']
  },
  { 
    id: 'viral', 
    label: 'Viral', 
    desc: 'Fast-paced, energetic',
    emoji: '🔥',
    cutSpeed: 'fast',
    lighting: 'bright',
    music: 'upbeat',
    characteristics: ['Hook in 1s', 'Quick pacing', 'High energy', 'Shareable moment']
  },
]

// Video model options
const videoModelOptions = [
  {
    id: 'seedance-lite',
    label: 'Seedance Lite',
    provider: 'Replicate',
    desc: 'High quality, great motion',
    recommended: true
  },
  {
    id: 'sora',
    label: 'Sora',
    provider: 'Kie.ai',
    desc: 'OpenAI Sora via Kie.ai',
    recommended: false
  },
]

// Audio source options
const audioSourceOptions = [
  { id: 'ai-generated', label: 'AI Generated', desc: 'Auto-match to video duration', icon: Wand2 },
  { id: 'upload', label: 'Upload Audio', desc: 'Detect duration automatically', icon: Upload },
  { id: 'url', label: 'Audio URL', desc: 'Import from external source', icon: LinkIcon },
]

// Caption style options
const captionStyles = [
  { id: 'zack-d', label: 'Zack D Style', desc: 'Word-by-word, red highlight', color: '#ff0000' },
  { id: 'modern', label: 'Modern Bold', desc: 'Clean, bold typography', color: '#ffffff' },
  { id: 'cinematic', label: 'Cinematic', desc: 'Elegant, movie-like', color: '#f0f0f0' },
  { id: 'energetic', label: 'Energetic', desc: 'Bouncy, colorful', color: '#ffff00' },
]

interface ApiStatus {
  name: string
  status: 'connected' | 'disconnected' | 'checking' | 'fallback';
  message: string;
}

interface AudioFile {
  file: File
  duration: number
  url: string
}

export default function CreateShortPage() {
  const [step, setStep] = useState(1)
  const [topic, setTopic] = useState('')
  const [selectedDuration, setSelectedDuration] = useState(30)
  const [selectedStyle, setSelectedStyle] = useState('zack-d-classic')
  const [selectedVideoModel, setSelectedVideoModel] = useState('seedance-lite')
  const [selectedCaptionStyle, setSelectedCaptionStyle] = useState('zack-d')
  const [audioSource, setAudioSource] = useState('ai-generated')
  const [audioFile, setAudioFile] = useState<AudioFile | null>(null)
  const [audioUrl, setAudioUrl] = useState('')
  const [lockToAudioDuration, setLockToAudioDuration] = useState(true)
  const [generatedScripts, setGeneratedScripts] = useState<string[]>([])
  const [selectedScript, setSelectedScript] = useState('')
  const [editedScript, setEditedScript] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [isGeneratingScripts, setIsGeneratingScripts] = useState(false)
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false)
  const [projectId, setProjectId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const [userCredits, setUserCredits] = useState<number | null>(null)
  const [creditCost, setCreditCost] = useState(100)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [apiStatuses, setApiStatuses] = useState<ApiStatus[]>([
    { name: 'Zack D Script AI', status: 'checking', message: 'Checking script generation...' },
    { name: 'Video Generation', status: 'checking', message: 'Checking video pipeline...' },
    { name: 'Audio Sync Engine', status: 'checking', message: 'Checking audio processing...' },
  ])
  const [showStatusDetails, setShowStatusDetails] = useState(false)
  const [generationLogs, setGenerationLogs] = useState<string[]>([])
  const [scriptTimings, setScriptTimings] = useState<{beat: number; startTime: number; duration: number}[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Storyboard state
  const [storyboardScenes, setStoryboardScenes] = useState<Array<{
    sceneIndex: number
    url: string
    prompt: string
    description: string
    voiceover: string
  }>>([])
  const [storyboardId, setStoryboardId] = useState<string | null>(null)
  const [isGeneratingStoryboard, setIsGeneratingStoryboard] = useState(false)
  const [regeneratingScenes, setRegeneratingScenes] = useState<Set<number>>(new Set())

  const selectedStyleData = styleOptions.find(s => s.id === selectedStyle)
  const selectedDurationData = durationOptions.find(d => d.id === selectedDuration)

  // Fetch user credits and check auth on load
  useEffect(() => {
    checkAuthAndFetchCredits()
  }, [])

  // Check API statuses
  useEffect(() => {
    checkApiStatuses()
  }, [])

  // Poll for progress when in step 3
  useEffect(() => {
    if (step !== 3 || !projectId) return

    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch(`/api/video-progress?projectId=${projectId}`)
        if (!response.ok) return

        const data = await response.json()
        
        // Smooth progress animation - only update if progress increased
        setProgress(prev => {
          const newProgress = data.progress || 0
          return newProgress > prev ? newProgress : prev
        })
        
        setStatusText(data.statusText)
        
        if (data.logs && data.logs.length > 0) {
          setGenerationLogs(prev => {
            const newLogs = data.logs.filter((l: string) => !prev.includes(l))
            return newLogs.length > 0 ? [...prev, ...newLogs] : prev
          })
        }

        if (data.status === 'completed' && data.videoUrl) {
          setProgress(100)
          setVideoUrl(data.videoUrl)
          setIsComplete(true)
          setIsGeneratingVideo(false)
          clearInterval(pollInterval)
        } else if (data.status === 'failed') {
          setError('Video generation failed: ' + (data.error || 'Unknown error'))
          setIsGeneratingVideo(false)
          clearInterval(pollInterval)
        }
      } catch (error) {
        console.error('Poll error:', error)
      }
    }, 1500) // Poll every 1.5 seconds for more responsive updates

    return () => clearInterval(pollInterval)
  }, [step, projectId])

  async function checkAuthAndFetchCredits() {
    try {
      // Check session
      const sessionRes = await fetch('/api/auth/session')
      if (!sessionRes.ok) {
        setIsAuthenticated(false)
        return
      }
      
      setIsAuthenticated(true)
      
      // Fetch credits
      const creditsRes = await fetch('/api/credits')
      if (creditsRes.ok) {
        const data = await creditsRes.json()
        setUserCredits(data.credits + data.monthly_credits)
      }
    } catch (error) {
      console.error('Auth check error:', error)
      setIsAuthenticated(false)
    }
  }

  async function checkApiStatuses() {
    // Simulated checks
    setTimeout(() => {
      setApiStatuses(prev => prev.map(api => ({
        ...api,
        status: 'connected',
        message: 'Ready'
      })))
    }, 2000)
  }

  // Handle audio file upload
  async function handleAudioUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    // Create object URL for the file
    const url = URL.createObjectURL(file)
    
    // Create audio element to get duration
    const audio = new Audio(url)
    audio.addEventListener('loadedmetadata', () => {
      const duration = Math.round(audio.duration)
      setAudioFile({ file, duration, url })
      
      // If locking to audio duration, update selected duration
      if (lockToAudioDuration) {
        // Find closest duration option or use custom
        const closest = durationOptions.reduce((prev, curr) => 
          Math.abs(curr.id - duration) < Math.abs(prev.id - duration) ? curr : prev
        )
        setSelectedDuration(duration)
        addLog(`🎵 Audio duration detected: ${duration}s - Video will match exactly`)
      }
    })
  }

  // Calculate beat timings based on audio duration
  const calculateBeatTimings = useCallback((duration: number, numBeats: number) => {
    const beatDuration = duration / numBeats
    return Array.from({ length: numBeats }, (_, i) => ({
      beat: i + 1,
      startTime: i * beatDuration,
      duration: beatDuration
    }))
  }, [])

  async function generateScripts() {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setIsGeneratingScripts(true)
    setError('')
    
    const targetDuration = audioFile?.duration || selectedDuration
    const numBeats = selectedDurationData?.beats || 5

    try {
      const response = await fetch('/api/generate-short-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          duration: targetDuration,
          style: selectedStyle,
          numBeats,
          audioDuration: audioFile?.duration,
          lockToAudio: lockToAudioDuration && !!audioFile,
          zackDStyle: selectedStyle.startsWith('zack-d'),
          captionStyle: selectedCaptionStyle
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to generate scripts')
      }

      const data = await response.json()
      setGeneratedScripts(data.scripts)
      
      // Calculate beat timings
      const timings = calculateBeatTimings(targetDuration, numBeats)
      setScriptTimings(timings)
      
      setStep(2)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to generate scripts')
    } finally {
      setIsGeneratingScripts(false)
    }
  }

  async function generateVideo() {
    const scriptToUse = isEditing ? editedScript : selectedScript
    if (!scriptToUse) {
      setError('Please select or edit a script')
      return
    }

    setIsGeneratingVideo(true)
    setError('')
    setGenerationLogs([])

    try {
      const targetDuration = audioFile?.duration || selectedDuration
      
      const response = await fetch('/api/generate-short-v2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: scriptToUse,
          duration: targetDuration,
          style: selectedStyle,
          videoModel: selectedVideoModel,
          voiceoverScript: scriptToUse,
          generateStoryboard: true
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to start video generation')
      }

      const data = await response.json()
      setProjectId(data.projectId)
      setStep(3)
      addLog(`🎬 Video generation started`)
      addLog(`⏱️ Target duration: ${targetDuration}s`)
      if (audioFile) {
        addLog(`🎵 Audio-sync mode: Video will match audio exactly`)
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to start video generation')
      setIsGeneratingVideo(false)
    }
  }

  function addLog(message: string) {
    setGenerationLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`])
  }

  function reset() {
    setStep(1)
    setTopic('')
    setSelectedScript('')
    setEditedScript('')
    setIsEditing(false)
    setVideoUrl('')
    setProjectId(null)
    setIsComplete(false)
    setError('')
    setProgress(0)
    setStatusText('')
    setGenerationLogs([])
    setAudioFile(null)
    setAudioUrl('')
    setScriptTimings([])
    setStoryboardScenes([])
    setStoryboardId(null)
    setIsGeneratingStoryboard(false)
    setRegeneratingScenes(new Set())
  }

  // Generate storyboard with images
  async function generateStoryboard() {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setIsGeneratingStoryboard(true)
    setError('')

    try {
      const response = await fetch('/api/generate-storyboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: topic,
          duration: selectedDuration,
          style: selectedStyle,
          numScenes: 4
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to generate storyboard')
      }

      const data = await response.json()
      setStoryboardId(data.storyboardId)
      setStoryboardScenes(data.scenes)
      setStep(2) // Move to storyboard approval step
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to generate storyboard')
    } finally {
      setIsGeneratingStoryboard(false)
    }
  }

  // Regenerate a specific scene
  async function regenerateScene(sceneIndex: number) {
    if (!storyboardId) return

    const scene = storyboardScenes[sceneIndex]
    if (!scene) return

    setRegeneratingScenes(prev => new Set(prev).add(sceneIndex))

    try {
      const response = await fetch('/api/regenerate-scene', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storyboardId,
          sceneIndex,
          prompt: scene.prompt,
          style: selectedStyle
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to regenerate scene')
      }

      const data = await response.json()
      
      // Update the scene with new image
      setStoryboardScenes(prev => prev.map((s, i) =>
        i === sceneIndex ? { ...s, url: data.url } : s
      ))
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to regenerate scene')
    } finally {
      setRegeneratingScenes(prev => {
        const newSet = new Set(prev)
        newSet.delete(sceneIndex)
        return newSet
      })
    }
  }

  // Approve storyboard and generate video
  async function approveAndGenerateVideo() {
    if (storyboardScenes.length === 0) {
      setError('No scenes to generate video from')
      return
    }

    setIsGeneratingVideo(true)
    setError('')
    setGenerationLogs([])

    try {
      const targetDuration = selectedDuration
      const approvedImages = storyboardScenes.map(s => s.url)
      
      // Combine voiceover texts
      const fullVoiceover = storyboardScenes.map(s => s.voiceover).join(' ')
      
      // Add initial log
      addLog('🚀 Starting video generation...')
      addLog(`📤 Sending request to ${selectedVideoModel} AI...`)

      const response = await fetch('/api/generate-short-v2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: topic,
          duration: targetDuration,
          style: selectedStyle,
          videoModel: selectedVideoModel,
          uploadedImages: approvedImages,
          useUploadedImages: true,
          generateStoryboard: false,
          voiceoverScript: fullVoiceover
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to start video generation')
      }

      const data = await response.json()
      setProjectId(data.projectId)
      setStep(3)
      addLog(`🎬 Video generation started`)
      addLog(`⏱️ Target duration: ${targetDuration}s`)
      addLog(`📸 Using ${approvedImages.length} approved scenes`)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to start video generation')
      setIsGeneratingVideo(false)
    }
  }

  // Calculate actual credit cost based on duration
  const actualCreditCost = Math.round((selectedDuration / 30) * 100)

  if (isAuthenticated === false) {
    return (
      <DashboardLayout>
        <PageWrapper title="Create Short">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-red-500/10 flex items-center justify-center">
                <Shield className="w-10 h-10 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
              <p className="text-gray-400 mb-6">Please sign in to create AI shorts</p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-xl"
              >
                Sign In
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </PageWrapper>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <PageWrapper title="Create Short">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[
                { num: 1, label: 'Setup' },
                { num: 2, label: 'Storyboard' },
                { num: 3, label: 'Generate' },
              ].map((s, i) => (
                <div key={s.num} className="flex items-center flex-1">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                    step >= s.num 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
                      : 'bg-white/5 text-gray-500'
                  }`}>
                    {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                  </div>
                  <span className={`ml-3 font-medium ${step >= s.num ? 'text-white' : 'text-gray-500'}`}>
                    {s.label}
                  </span>
                  {i < 2 && (
                    <div className={`flex-1 h-1 mx-4 rounded-full ${
                      step > s.num ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-white/5'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Step 1: Input */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Topic Input */}
              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6">
                <label className="block text-white font-medium mb-3">
                  What's your video about?
                </label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="E.g., A mysterious door that appears in your house, What if you could freeze time, The last person on Earth receives a phone call..."
                  className="w-full h-32 bg-[#0a0a0f] border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/50 resize-none"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-sm text-gray-500">
                    {topic.length}/500 characters
                  </span>
                  <span className="text-sm text-gray-500">
                    Zack D Films style works great with mysterious premises
                  </span>
                </div>
              </div>

              {/* Audio Source Selection */}
              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Music className="w-5 h-5 text-green-400" />
                  <label className="text-white font-medium">Audio Source</label>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {audioSourceOptions.map((source) => (
                    <button
                      key={source.id}
                      onClick={() => setAudioSource(source.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        audioSource === source.id
                          ? 'border-green-500 bg-green-500/10'
                          : 'border-white/10 hover:border-white/20 bg-white/5'
                      }`}
                    >
                      <source.icon className={`w-6 h-6 mb-2 ${
                        audioSource === source.id ? 'text-green-400' : 'text-gray-400'
                      }`} />
                      <p className="font-medium text-white">{source.label}</p>
                      <p className="text-xs text-gray-500 mt-1">{source.desc}</p>
                    </button>
                  ))}
                </div>

                {/* Audio Upload */}
                {audioSource === 'upload' && (
                  <div className="mt-4">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="audio/*"
                      onChange={handleAudioUpload}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full p-4 border border-dashed border-white/20 rounded-xl hover:border-green-500/50 hover:bg-green-500/5 transition-all"
                    >
                      {audioFile ? (
                        <div className="flex items-center justify-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                          <span className="text-white">{audioFile.file.name}</span>
                          <span className="text-green-400">({audioFile.duration}s)</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="w-8 h-8 text-gray-500" />
                          <span className="text-gray-400">Click to upload audio file</span>
                          <span className="text-xs text-gray-500">MP3, WAV, M4A supported</span>
                        </div>
                      )}
                    </button>
                    
                    {audioFile && (
                      <div className="mt-3 flex items-center gap-3 p-3 bg-green-500/10 rounded-lg">
                        <Timer className="w-5 h-5 text-green-400" />
                        <div>
                          <p className="text-sm text-white">Duration detected: <strong>{audioFile.duration}s</strong></p>
                          <p className="text-xs text-gray-500">Video will be generated to match this duration exactly</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Audio URL */}
                {audioSource === 'url' && (
                  <div className="mt-4">
                    <input
                      type="url"
                      value={audioUrl}
                      onChange={(e) => setAudioUrl(e.target.value)}
                      placeholder="https://example.com/audio.mp3"
                      className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl p-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/50"
                    />
                  </div>
                )}
              </div>

              {/* Duration Selection */}
              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-green-400" />
                    <label className="text-white font-medium">Duration</label>
                  </div>
                  {audioFile && (
                    <div className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={lockToAudioDuration}
                        onChange={(e) => setLockToAudioDuration(e.target.checked)}
                        className="rounded border-gray-600 text-green-500 focus:ring-green-500"
                      />
                      <span className="text-green-400">Lock to audio duration ({audioFile.duration}s)</span>
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {durationOptions.map((duration) => (
                    <button
                      key={duration.id}
                      onClick={() => setSelectedDuration(duration.id)}
                      disabled={false}
                      className={`p-4 rounded-xl border text-center transition-all hover:border-green-500/50 ${
                        selectedDuration === duration.id
                          ? 'border-green-500 bg-green-500/10'
                          : 'border-white/10 bg-white/5'
                        }`}
                    >
                      <p className="text-2xl font-bold text-white">{duration.label}</p>
                      <p className="text-xs text-gray-500 mt-1">{duration.desc}</p>
                      <p className="text-xs text-green-400 mt-1">{duration.beats} beats</p>
                    </button>
                  ))}
                </div>
                
                {audioFile && lockToAudioDuration && (
                  <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-sm text-green-400">
                      <strong>Duration locked to audio:</strong> Video will be {audioFile.duration}s to match your audio file
                    </p>
                  </div>
                )}
              </div>

              {/* Style Selection - Enhanced with Zack D options */}
              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Film className="w-5 h-5 text-green-400" />
                  <label className="text-white font-medium">Video Style</label>
                  <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full">Zack D</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {styleOptions.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedStyle === style.id
                          ? 'border-green-500 bg-green-500/10'
                          : 'border-white/10 hover:border-white/20 bg-white/5'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{style.emoji}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-white">{style.label}</p>
                            {style.id.startsWith('zack-d') && (
                              <span className="px-1.5 py-0.5 bg-red-500 text-white text-[10px] rounded">ZD</span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500">{style.desc}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {style.characteristics?.map((char, i) => (
                              <span key={i} className="px-1.5 py-0.5 bg-white/10 text-gray-400 text-[10px] rounded">
                                {char}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Model Selection */}
              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Video className="w-5 h-5 text-green-400" />
                  <label className="text-white font-medium">AI Video Model</label>
                  <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">AI</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {videoModelOptions.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedVideoModel(model.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedVideoModel === model.id
                          ? 'border-green-500 bg-green-500/10'
                          : 'border-white/10 hover:border-white/20 bg-white/5'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-white">{model.label}</p>
                            {model.recommended && (
                              <span className="px-1.5 py-0.5 bg-green-500 text-white text-[10px] rounded">Default</span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{model.desc}</p>
                          <p className="text-xs text-gray-600 mt-1">via {model.provider}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Caption Style */}
              {selectedStyle.startsWith('zack-d') && (
                <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Type className="w-5 h-5 text-green-400" />
                    <label className="text-white font-medium">Caption Style</label>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {captionStyles.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setSelectedCaptionStyle(style.id)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          selectedCaptionStyle === style.id
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-white/10 hover:border-white/20 bg-white/5'
                        }`}
                      >
                        <p className="font-medium text-white">{style.label}</p>
                        <p className="text-xs text-gray-500">{style.desc}</p>
                        <div 
                          className="w-full h-2 rounded mt-2" 
                          style={{ backgroundColor: style.color }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Generate Button */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Zap className="w-4 h-4" />
                  Costs {actualCreditCost} credits
                </div>
                <button
                  onClick={generateStoryboard}
                  disabled={isGeneratingStoryboard || !topic.trim()}
                  className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGeneratingStoryboard ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Creating Storyboard...
                    </>
                  ) : (
                    <>
                      Generate Storyboard
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Storyboard Approval */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Storyboard - Review & Approve</h3>
                  <button
                    onClick={() => setStep(1)}
                    className="text-sm text-gray-400 hover:text-white"
                  >
                    Back
                  </button>
                </div>

                <p className="text-gray-400 mb-6">
                  Review the AI-generated scenes. Click "Regenerate" if you want a different image for any scene.
                  When you're happy with all scenes, click "Generate Video".
                </p>

                {/* Storyboard Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {storyboardScenes.map((scene, index) => (
                    <div
                      key={index}
                      className="bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden"
                    >
                      {/* Scene Image */}
                      <div className="aspect-video bg-black relative">
                        {scene.url ? (
                          <img
                            src={scene.url}
                            alt={`Scene ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-600">
                            No image
                          </div>
                        )}
                        
                        {/* Scene Number Badge */}
                        <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 rounded text-white text-sm font-bold">
                          Scene {index + 1}
                        </div>

                        {/* Regenerate Button */}
                        <button
                          onClick={() => regenerateScene(index)}
                          disabled={regeneratingScenes.has(index)}
                          className="absolute top-2 right-2 p-2 bg-black/70 hover:bg-black/90 rounded-lg text-white transition-colors disabled:opacity-50"
                          title="Regenerate this scene"
                        >
                          {regeneratingScenes.has(index) ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <RefreshCw className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      {/* Scene Details */}
                      <div className="p-4 space-y-3">
                        <p className="text-sm text-gray-400">{scene.description}</p>
                        
                        {/* Voiceover Text */}
                        <div className="bg-white/5 rounded-lg p-3">
                          <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                            <Volume2 className="w-3 h-3" />
                            Voiceover
                          </p>
                          <p className="text-sm text-white italic">"{scene.voiceover}"</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 border border-white/10 text-white rounded-xl hover:bg-white/5 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={approveAndGenerateVideo}
                    disabled={isGeneratingVideo || storyboardScenes.length === 0}
                    className="flex-[2] py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isGeneratingVideo ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Starting...
                      </>
                    ) : (
                      <>
                        <Video className="w-5 h-5" />
                        Generate Video
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Generation Progress */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-[#1A1D24] border border-white/10 rounded-2xl p-8 text-center">
                {!isComplete ? (
                  <>
                    {/* Circular Progress */}
                    <div className="w-24 h-24 mx-auto mb-6 relative">
                      <div className="absolute inset-0 rounded-full border-4 border-white/10" />
                      <motion.div
                        className="absolute inset-0 rounded-full border-4 border-green-500 border-t-transparent"
                        animate={{ rotate: progress * 3.6 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">{Math.round(progress)}%</span>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {isGeneratingVideo ? '🎬 Creating Your Video' : 'Processing'}
                    </h3>
                    
                    {/* Status Text with Pulsing Animation */}
                    <motion.p
                      className="text-gray-300 mb-4 text-sm max-w-md mx-auto"
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {statusText || 'Initializing...'}
                    </motion.p>

                    {/* Linear Progress Bar */}
                    <div className="max-w-md mx-auto mb-6">
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                      </div>
                      
                      {/* Progress Stage Indicators */}
                      <div className="flex justify-between mt-2 text-xs">
                        <span className={progress >= 5 ? 'text-green-400' : 'text-gray-600'}>Setup</span>
                        <span className={progress >= 30 ? 'text-green-400' : 'text-gray-600'}>Voice</span>
                        <span className={progress >= 40 && progress < 80 ? 'text-green-400 animate-pulse' : progress >= 80 ? 'text-green-400' : 'text-gray-600'}>
                          {progress >= 40 && progress < 80 ? 'AI Rendering...' : 'Video'}
                        </span>
                        <span className={progress >= 80 && progress < 100 ? 'text-green-400 animate-pulse' : progress >= 100 ? 'text-green-400' : 'text-gray-600'}>
                          {progress >= 80 && progress < 100 ? 'Saving...' : 'Save'}
                        </span>
                      </div>
                    </div>

                    {/* Time Estimate */}
                    {progress < 100 && progress > 0 && (
                      <div className="mb-4 text-xs text-gray-500">
                        {progress < 40 && 'Preparing assets... (~10s)'}
                        {progress >= 40 && progress < 75 && 'AI is generating your video. This takes 30-90 seconds...'}
                        {progress >= 75 && progress < 100 && 'Almost there! Downloading and saving...'}
                      </div>
                    )}

                    {/* Audio Sync Indicator */}
                    {audioFile && (
                      <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg inline-flex items-center gap-2">
                        <Music className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-green-400">
                          Syncing to audio: {audioFile.duration}s
                        </span>
                      </div>
                    )}

                    {/* Generation Logs - Collapsible */}
                    {generationLogs.length > 0 && (
                      <div className="mt-4 p-3 bg-[#0a0a0f] rounded-xl max-h-32 overflow-y-auto border border-white/5">
                        <p className="text-xs text-gray-600 mb-1 font-mono">Activity:</p>
                        <div className="space-y-1">
                          {generationLogs.slice(-3).map((log, i) => (
                            <motion.p
                              key={i}
                              className="text-xs text-gray-400 font-mono"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              {log}
                            </motion.p>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-12 h-12 text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Video Complete!</h3>
                    <p className="text-gray-400 mb-6">Your short is ready to download</p>
                    <div className="flex gap-4 justify-center">
                      <a
                        href={videoUrl}
                        download
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-xl"
                      >
                        <Download className="w-5 h-5" />
                        Download
                      </a>
                      <button
                        onClick={reset}
                        className="flex items-center gap-2 px-6 py-3 border border-white/10 text-white rounded-xl hover:bg-white/5"
                      >
                        <RefreshCw className="w-5 h-5" />
                        Create Another
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </PageWrapper>
    </DashboardLayout>
  )
}
