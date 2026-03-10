'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Video, 
  UserCircle, 
  Youtube, 
  Briefcase,
  ChevronRight,
  Sparkles,
  Users,
  Globe
} from 'lucide-react'

const personas = [
  {
    id: 'content-creator',
    name: 'Content Creator',
    icon: Video,
    color: 'from-purple-500 to-pink-500',
    description: 'I create content across multiple platforms',
    features: ['Multi-platform automation', 'Cross-posting', 'Analytics dashboard', 'Content scheduling'],
    platforms: ['YouTube', 'Instagram', 'TikTok', 'X']
  },
  {
    id: 'influencer',
    name: 'Influencer',
    icon: UserCircle,
    color: 'from-pink-500 to-rose-500',
    description: 'I focus on building my personal brand',
    features: ['AI avatar creation', 'Brand collaboration tools', 'Audience insights', 'Engagement analytics'],
    platforms: ['Instagram', 'TikTok', 'YouTube']
  },
  {
    id: 'youtube-creator',
    name: 'YouTube Creator',
    icon: Youtube,
    color: 'from-red-500 to-orange-500',
    description: 'I create YouTube Shorts and long-form videos',
    features: ['AI Shorts generator', 'Thumbnail maker', 'SEO optimization', 'Auto-upload'],
    platforms: ['YouTube']
  },
  {
    id: 'entrepreneur',
    name: 'Entrepreneur',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
    description: 'I scale my business through social media',
    features: ['Lead generation', 'Brand monitoring', 'Multi-account management', 'ROI tracking'],
    platforms: ['LinkedIn', 'YouTube', 'Instagram', 'X']
  }
]

export default function PersonaSelection({ onSelect }: { onSelect: (persona: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="max-w-5xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">Welcome to VIROL</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What's your creator type?
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We'll customize your experience based on your goals and preferred platforms
          </p>
        </div>

        {/* Persona Cards */}
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {personas.map((persona, index) => {
            const Icon = persona.icon
            const isSelected = selected === persona.id
            const isHovered = hovered === persona.id

            return (
              <motion.button
                key={persona.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelected(persona.id)}
                onMouseEnter={() => setHovered(persona.id)}
                onMouseLeave={() => setHovered(null)}
                className={`relative text-left p-6 rounded-2xl border-2 transition-all duration-300 ${
                  isSelected
                    ? `bg-gradient-to-br ${persona.color} border-transparent`
                    : 'bg-[#12121a] border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-white/20' : `bg-gradient-to-br ${persona.color} bg-opacity-10`
                  }`}>
                    <Icon className={`w-7 h-7 ${isSelected ? 'text-white' : 'text-white'}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold mb-1 ${isSelected ? 'text-white' : 'text-white'}`}>
                      {persona.name}
                    </h3>
                    <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>
                      {persona.description}
                    </p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    isSelected ? 'border-white bg-white' : 'border-gray-600'
                  }`}>
                    {isSelected && <div className="w-3 h-3 bg-gray-900 rounded-full" />}
                  </div>
                </div>

                {/* Features Preview */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {persona.features.slice(0, 3).map((feature, i) => (
                      <span
                        key={i}
                        className={`text-xs px-2 py-1 rounded-full ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-gray-800 text-gray-400'
                        }`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Platforms */}
                <div className="mt-3 flex items-center gap-2">
                  <Globe className={`w-4 h-4 ${isSelected ? 'text-white/60' : 'text-gray-500'}`} />
                  <span className={`text-xs ${isSelected ? 'text-white/60' : 'text-gray-500'}`}>
                    {persona.platforms.join(' • ')}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Selection Details */}
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#12121a] border border-gray-800 rounded-2xl p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-5 h-5 text-orange-400" />
              <h3 className="text-white font-semibold">Recommended for you:</h3>
            </div>
            <ul className="space-y-2">
              {personas.find(p => p.id === selected)?.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Continue Button */}
        <div className="flex justify-center">
          <button
            onClick={() => selected && onSelect(selected)}
            disabled={!selected}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium text-lg hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
