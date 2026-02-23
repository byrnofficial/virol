'use client'

import { motion } from 'framer-motion'
import { 
  Briefcase, 
  Palette, 
  Type, 
  Target, 
  Users, 
  Edit3,
  Download,
  Share2
} from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function BrandKitPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <div className="ml-[280px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-600/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Brand Kit</h1>
                  <p className="text-gray-400">Your brand identity and guidelines</p>
                </div>
              </div>
              <div className="flex gap-3">
                <GlowButton variant="secondary" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </GlowButton>
                <GlowButton variant="primary" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </GlowButton>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Brand Identity */}
            <NeonCard glowColor="orange">
              <div className="flex items-center gap-3 mb-6">
                <Palette className="w-6 h-6 text-orange-400" />
                <h2 className="text-xl font-semibold text-white">Visual Identity</h2>
              </div>
              
              <div className="space-y-6">
                {/* Logo */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Brand Logo</label>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">N</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-2 bg-[#1a1a1a] rounded-lg text-sm text-gray-400 hover:text-white transition-colors">
                        Change
                      </button>
                      <button className="px-3 py-2 bg-[#1a1a1a] rounded-lg text-sm text-gray-400 hover:text-white transition-colors">
                        Download
                      </button>
                    </div>
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Brand Colors</label>
                  <div className="flex gap-3">
                    {[
                      { color: '#f97316', name: 'Primary Orange' },
                      { color: '#fbbf24', name: 'Amber' },
                      { color: '#ef4444', name: 'Accent Red' },
                      { color: '#0a0a0a', name: 'Dark' },
                    ].map((c) => (
                      <div key={c.color} className="text-center">
                        <div 
                          className="w-16 h-16 rounded-xl mb-2 border-2 border-gray-800"
                          style={{ backgroundColor: c.color }}
                        />
                        <p className="text-xs text-gray-500">{c.name}</p>
                        <p className="text-xs text-gray-600 font-mono">{c.color}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typography */}
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Typography</label>
                  <div className="space-y-3">
                    <div className="p-4 bg-[#1a1a1a] rounded-xl">
                      <p className="text-2xl text-white mb-1">Inter</p>
                      <p className="text-sm text-gray-500">Primary Font - Used for headings</p>
                    </div>
                    <div className="p-4 bg-[#1a1a1a] rounded-xl">
                      <p className="text-lg text-gray-300">Roboto</p>
                      <p className="text-sm text-gray-500">Secondary Font - Used for body text</p>
                    </div>
                  </div>
                </div>
              </div>
            </NeonCard>

            {/* Brand Voice */}
            <NeonCard glowColor="amber">
              <div className="flex items-center gap-3 mb-6">
                <Type className="w-6 h-6 text-amber-400" />
                <h2 className="text-xl font-semibold text-white">Brand Voice</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Voice Characteristics</label>
                  <div className="flex flex-wrap gap-2">
                    {['Professional', 'Innovative', 'Friendly', 'Direct', 'Helpful'].map((tag) => (
                      <span key={tag} className="px-3 py-1.5 bg-amber-500/10 text-amber-400 rounded-full text-sm border border-amber-500/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Mission Statement</label>
                  <p className="text-gray-300 bg-[#1a1a1a] p-4 rounded-xl">
                    Empowering businesses to scale their marketing through AI automation, 
                    making content creation faster, smarter, and more effective.
                  </p>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Key Messages</label>
                  <ul className="space-y-2">
                    {[
                      'AI-powered content that sounds human',
                      'Scale without sacrificing quality',
                      'Save time, increase output',
                    ].map((msg, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        {msg}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </NeonCard>

            {/* Target Audience */}
            <NeonCard glowColor="red">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-red-400" />
                <h2 className="text-xl font-semibold text-white">Target Audience</h2>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[#1a1a1a] rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Age Range</p>
                    <p className="text-white font-medium">25-45 years</p>
                  </div>
                  <div className="p-4 bg-[#1a1a1a] rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Job Level</p>
                    <p className="text-white font-medium">Manager to C-Level</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">Industries</p>
                  <div className="flex flex-wrap gap-2">
                    {['SaaS', 'Marketing', 'E-commerce', 'Technology', 'Agencies'].map((ind) => (
                      <span key={ind} className="px-3 py-1 bg-red-500/10 text-red-400 rounded-lg text-sm">
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">Pain Points</p>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Struggling to maintain content consistency</li>
                    <li>• Limited marketing resources and budget</li>
                    <li>• Need to scale content without hiring</li>
                  </ul>
                </div>
              </div>
            </NeonCard>

            {/* Content Guidelines */}
            <NeonCard glowColor="orange">
              <div className="flex items-center gap-3 mb-6">
                <Edit3 className="w-6 h-6 text-orange-400" />
                <h2 className="text-xl font-semibold text-white">Content Guidelines</h2>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[#1a1a1a] rounded-xl border border-green-500/20">
                    <p className="text-green-400 font-medium mb-2">Do's</p>
                    <ul className="space-y-1 text-sm text-gray-400">
                      <li>✓ Use clear, direct language</li>
                      <li>✓ Include data and examples</li>
                      <li>✓ Address pain points directly</li>
                      <li>✓ Show empathy and understanding</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-[#1a1a1a] rounded-xl border border-red-500/20">
                    <p className="text-red-400 font-medium mb-2">Don'ts</p>
                    <ul className="space-y-1 text-sm text-gray-400">
                      <li>✗ Use overly technical jargon</li>
                      <li>✗ Be too salesy or pushy</li>
                      <li>✗ Ignore customer feedback</li>
                      <li>✗ Use generic statements</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">Preferred Content Types</p>
                  <div className="flex flex-wrap gap-2">
                    {['How-to guides', 'Case studies', 'Industry insights', 'Product updates', 'Behind-the-scenes'].map((type) => (
                      <span key={type} className="px-3 py-1.5 bg-orange-500/10 text-orange-400 rounded-full text-sm">
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}