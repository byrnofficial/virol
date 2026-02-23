'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Globe, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2,
  Loader2,
  Building2,
  Users,
  Target,
  Palette,
  Type,
  Layout,
  FileText,
  Video,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
  Youtube
} from 'lucide-react'
import { GlowButton } from '@/components/ui/GlowButton'
import { useRouter } from 'next/navigation'

const steps = [
  { id: 'url', title: 'Brand URL', icon: Globe },
  { id: 'overview', title: 'Overview', icon: Building2 },
  { id: 'audience', title: 'Audience', icon: Users },
  { id: 'visual', title: 'Visual Style', icon: Palette },
  { id: 'font', title: 'Brand Font', icon: Type },
  { id: 'platforms', title: 'Platforms', icon: Layout },
  { id: 'topics', title: 'Topics', icon: Target },
]

const visualStyles = [
  { id: 'modern', name: 'Modern & Clean', colors: ['from-gray-100', 'to-gray-300'], desc: 'Minimal, professional, sleek' },
  { id: 'bold', name: 'Bold & Vibrant', colors: ['from-orange-500', 'to-red-500'], desc: 'High energy, eye-catching' },
  { id: 'elegant', name: 'Elegant & Luxury', colors: ['from-amber-700', 'to-yellow-600'], desc: 'Sophisticated, premium' },
  { id: 'playful', name: 'Playful & Fun', colors: ['from-pink-500', 'to-purple-500'], desc: 'Creative, approachable' },
  { id: 'natural', name: 'Natural & Organic', colors: ['from-green-600', 'to-emerald-400'], desc: 'Earthy, sustainable' },
  { id: 'tech', name: 'Tech & Futuristic', colors: ['from-cyan-500', 'to-blue-600'], desc: 'Innovative, cutting-edge' },
]

const brandFonts = [
  { id: 'inter', name: 'Inter', category: 'Sans-serif', sample: 'The quick brown fox' },
  { id: 'playfair', name: 'Playfair Display', category: 'Serif', sample: 'The quick brown fox' },
  { id: 'montserrat', name: 'Montserrat', category: 'Sans-serif', sample: 'The quick brown fox' },
  { id: 'roboto', name: 'Roboto', category: 'Sans-serif', sample: 'The quick brown fox' },
  { id: 'poppins', name: 'Poppins', category: 'Sans-serif', sample: 'The quick brown fox' },
  { id: 'merriweather', name: 'Merriweather', category: 'Serif', sample: 'The quick brown fox' },
]

const platforms = [
  { id: 'instagram', name: 'Instagram', icon: Instagram, type: 'social' },
  { id: 'twitter', name: 'X / Twitter', icon: Twitter, type: 'social' },
  { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, type: 'social' },
  { id: 'facebook', name: 'Facebook', icon: Facebook, type: 'social' },
  { id: 'youtube', name: 'YouTube', icon: Youtube, type: 'video' },
  { id: 'blog', name: 'Blog / Website', icon: FileText, type: 'content' },
  { id: 'email', name: 'Email Newsletter', icon: Mail, type: 'content' },
  { id: 'tiktok', name: 'Short Videos', icon: Video, type: 'video' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [brandUrl, setBrandUrl] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('')
  const [selectedFont, setSelectedFont] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])
  const [generatedTopics, setGeneratedTopics] = useState<string[]>([])

  const analyzeBrand = async () => {
    setIsAnalyzing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsAnalyzing(false)
    setCurrentStep(1)
  }

  const generateTopics = async () => {
    setIsAnalyzing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setGeneratedTopics([
      '10 AI Trends Transforming Marketing in 2024',
      'How to 10x Your Content Output Without Hiring',
      'The Ultimate Guide to Social Media Automation',
      '5 Ways AI Can Personalize Your Customer Experience',
      'Building a Content Strategy That Scales',
      'From Zero to Viral: Content Creation Secrets',
    ])
    setIsAnalyzing(false)
    setCurrentStep(6)
  }

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    )
  }

  const finishOnboarding = () => {
    router.push('/app')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-xl mx-auto"
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mx-auto mb-6">
              <Globe className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Let's Analyze Your Brand</h2>
            <p className="text-gray-400 mb-8">
              Enter your website or social media URL and we'll automatically analyze your brand voice, 
              style, and content to create your personalized AI model.
            </p>
            <div className="flex gap-4">
              <input
                type="url"
                value={brandUrl}
                onChange={(e) => setBrandUrl(e.target.value)}
                placeholder="https://yourcompany.com"
                className="input-warm flex-1 text-lg"
              />
              <GlowButton 
                onClick={analyzeBrand} 
                disabled={isAnalyzing || !brandUrl}
                variant="primary"
                size="lg"
              >
                {isAnalyzing ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Analyze
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </GlowButton>
            </div>
          </motion.div>
        )

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Business Overview</h2>
            <p className="text-gray-400 mb-8 text-center">Here's what we discovered about your brand</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#111111] rounded-2xl border border-orange-500/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="w-6 h-6 text-orange-400" />
                  <h3 className="text-lg font-semibold text-white">Company Profile</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Industry</span>
                    <span className="text-white">SaaS / Technology</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Company Size</span>
                    <span className="text-white">50-200 employees</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Location</span>
                    <span className="text-white">San Francisco, CA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Founded</span>
                    <span className="text-white">2019</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#111111] rounded-2xl border border-orange-500/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-orange-400" />
                  <h3 className="text-lg font-semibold text-white">Brand Positioning</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-500 text-sm">Mission</span>
                    <p className="text-white text-sm mt-1">
                      Empowering businesses to scale their marketing through AI automation
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">Voice & Tone</span>
                    <div className="flex gap-2 mt-1">
                      {['Professional', 'Innovative', 'Friendly'].map(tag => (
                        <span key={tag} className="px-2 py-1 bg-orange-500/10 text-orange-400 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <GlowButton onClick={() => setCurrentStep(2)} variant="primary">
                Continue
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Target Audience</h2>
            <p className="text-gray-400 mb-8 text-center">Understanding your ideal customers</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#111111] rounded-2xl border border-orange-500/20 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Demographics</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-gray-500 text-sm">Age Range</span>
                    <p className="text-white">25-45 years old</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">Job Titles</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {['CMO', 'Marketing Director', 'Content Manager', 'Growth Lead'].map(tag => (
                        <span key={tag} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">Location</span>
                    <p className="text-white">North America, Europe, APAC</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#111111] rounded-2xl border border-orange-500/20 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Psychographics</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-gray-500 text-sm">Pain Points</span>
                    <ul className="text-white text-sm mt-1 space-y-1">
                      <li>• Struggling with content consistency</li>
                      <li>• Limited marketing resources</li>
                      <li>• Need to scale without hiring</li>
                    </ul>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">Goals</span>
                    <ul className="text-white text-sm mt-1 space-y-1">
                      <li>• Increase content output</li>
                      <li>• Improve engagement rates</li>
                      <li>• Generate more leads</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <GlowButton onClick={() => setCurrentStep(1)} variant="secondary">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </GlowButton>
              <GlowButton onClick={() => setCurrentStep(3)} variant="primary">
                Continue
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Choose Your Visual Style</h2>
            <p className="text-gray-400 mb-8 text-center">Select the aesthetic that best represents your brand</p>
            
            <div className="grid md:grid-cols-3 gap-4">
              {visualStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    selectedStyle === style.id
                      ? 'border-orange-500 bg-orange-500/10'
                      : 'border-gray-800 bg-[#111111] hover:border-gray-700'
                  }`}
                >
                  <div className={`h-24 rounded-xl bg-gradient-to-br ${style.colors[0]} ${style.colors[1]} mb-4`} />
                  <h3 className="text-white font-semibold mb-1">{style.name}</h3>
                  <p className="text-gray-500 text-sm">{style.desc}</p>
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <GlowButton onClick={() => setCurrentStep(2)} variant="secondary">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </GlowButton>
              <GlowButton 
                onClick={() => setCurrentStep(4)} 
                variant="primary"
                disabled={!selectedStyle}
              >
                Continue
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
            </div>
          </motion.div>
        )

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Select Your Brand Font</h2>
            <p className="text-gray-400 mb-8 text-center">Choose the typography that matches your brand personality</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Font Selection */}
              <div className="space-y-4">
                {brandFonts.map((font) => (
                  <button
                    key={font.id}
                    onClick={() => setSelectedFont(font.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      selectedFont === font.id
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-800 bg-[#111111] hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-semibold">{font.name}</h3>
                        <p className="text-gray-500 text-sm">{font.category}</p>
                      </div>
                      {selectedFont === font.id && (
                        <CheckCircle2 className="w-5 h-5 text-orange-400" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Preview */}
              <div className="bg-[#111111] rounded-2xl border border-orange-500/20 p-8">
                <h3 className="text-gray-500 text-sm mb-4">Preview</h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-4xl text-white mb-2">
                      {selectedFont ? brandFonts.find(f => f.id === selectedFont)?.sample : 'The quick brown fox'}
                    </p>
                    <p className="text-gray-500">Heading Style</p>
                  </div>
                  <div>
                    <p className="text-lg text-gray-300 leading-relaxed">
                      Create compelling content that resonates with your audience and drives engagement across all platforms.
                    </p>
                    <p className="text-gray-500 mt-2">Body Text Style</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <GlowButton onClick={() => setCurrentStep(3)} variant="secondary">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </GlowButton>
              <GlowButton 
                onClick={() => setCurrentStep(5)} 
                variant="primary"
                disabled={!selectedFont}
              >
                Continue
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
            </div>
          </motion.div>
        )

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Select Your Content Platforms</h2>
            <p className="text-gray-400 mb-8 text-center">Choose where you want to publish your AI-generated content</p>
            
            <div className="grid md:grid-cols-4 gap-4">
              {platforms.map((platform) => {
                const Icon = platform.icon
                const isSelected = selectedPlatforms.includes(platform.id)
                return (
                  <button
                    key={platform.id}
                    onClick={() => togglePlatform(platform.id)}
                    className={`p-6 rounded-2xl border-2 transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-800 bg-[#111111] hover:border-gray-700'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-3 ${isSelected ? 'text-orange-400' : 'text-gray-400'}`} />
                    <p className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                      {platform.name}
                    </p>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mx-auto mt-2" />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="mt-8 flex justify-between">
              <GlowButton onClick={() => setCurrentStep(4)} variant="secondary">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </GlowButton>
              <GlowButton 
                onClick={generateTopics} 
                variant="primary"
                disabled={selectedPlatforms.length === 0 || isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Topics
                    <Sparkles className="w-5 h-5 ml-2" />
                  </>
                )}
              </GlowButton>
            </div>
          </motion.div>
        )

      case 6:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Your First Week of Content</h2>
            <p className="text-gray-400 mb-8 text-center">AI-generated topics tailored to your brand and audience</p>
            
            <div className="space-y-4 mb-8">
              {generatedTopics.map((topic, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-[#111111] rounded-xl border border-orange-500/20"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{topic}</p>
                    <p className="text-gray-500 text-sm">Ready to create</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-2xl border border-orange-500/20 p-6 mb-8">
              <div className="flex items-center gap-4">
                <Sparkles className="w-8 h-8 text-orange-400" />
                <div>
                  <h3 className="text-white font-semibold">Your Content Calendar is Ready!</h3>
                  <p className="text-gray-400 text-sm">
                    We've prepared your first week of content. Access your dashboard to start creating.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <GlowButton onClick={finishOnboarding} variant="primary" size="lg">
                Go to Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
            </div>
          </motion.div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
                      index <= currentStep 
                        ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white' 
                        : 'bg-gray-800 text-gray-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs ${index <= currentStep ? 'text-orange-400' : 'text-gray-500'}`}>
                    {step.title}
                  </span>
                </div>
              )
            })}
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-orange-500 to-amber-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>
      </div>
    </div>
  )
}