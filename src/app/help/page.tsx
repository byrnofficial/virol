'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Search, 
  PlayCircle, 
  FileText, 
  MessageCircle,
  Video,
  ChevronRight,
  ExternalLink,
  HelpCircle
} from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('guides')

  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: PlayCircle },
    { id: 'content-creation', label: 'Content Creation', icon: FileText },
    { id: 'video-tools', label: 'Video Tools', icon: Video },
    { id: 'automation', label: 'Automation', icon: MessageCircle },
  ]

  const guides = [
    { title: 'Quick Start Guide', description: 'Learn the basics of NEXUS AI in 5 minutes', duration: '5 min read', category: 'getting-started' },
    { title: 'Creating Your First Campaign', description: 'Step-by-step guide to creating a content campaign', duration: '10 min read', category: 'getting-started' },
    { title: 'AI Content Best Practices', description: 'Tips for getting the best results from AI generation', duration: '8 min read', category: 'content-creation' },
    { title: 'Video Editing Tutorial', description: 'Master the video editor with this comprehensive guide', duration: '15 min read', category: 'video-tools' },
    { title: 'Setting Up Automation', description: 'Automate your social media posting', duration: '12 min read', category: 'automation' },
    { title: 'Brand Kit Setup', description: 'Configure your brand identity and voice', duration: '7 min read', category: 'getting-started' },
  ]

  const tutorials = [
    { title: 'Dashboard Overview', thumbnail: '🎬', duration: '3:45' },
    { title: 'Content Calendar Walkthrough', thumbnail: '🎬', duration: '5:20' },
    { title: 'AI Writing Assistant Demo', thumbnail: '🎬', duration: '4:15' },
    { title: 'Video Clipping Tutorial', thumbnail: '🎬', duration: '8:30' },
  ]

  const faqs = [
    { q: 'How do I get started with NEXUS AI?', a: 'After signing up, complete the onboarding process to set up your brand kit and content preferences. Then you can start creating content right away!' },
    { q: 'What AI models power NEXUS AI?', a: 'We use state-of-the-art models including GPT-4, Claude, and custom-trained models optimized for marketing content.' },
    { q: 'Can I export my content?', a: 'Yes! You can export content in various formats including PDF, Word, HTML, and directly publish to social media platforms.' },
    { q: 'Is there a free trial?', a: 'Yes, we offer a 14-day free trial with full access to all features. No credit card required.' },
  ]

  const filteredGuides = guides.filter(g => 
    g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-600/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Help & Learn</h1>
                <p className="text-gray-400">Documentation, tutorials, and support</p>
              </div>
            </div>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search documentation, guides, and tutorials..."
                className="w-full pl-12 pr-4 py-4 bg-[#12121a] border border-gray-800 rounded-2xl text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 mb-8"
          >
            {[
              { id: 'guides', label: 'Guides', icon: FileText },
              { id: 'tutorials', label: 'Video Tutorials', icon: Video },
              { id: 'faq', label: 'FAQ', icon: HelpCircle },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                    : 'bg-[#12121a] text-gray-400 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {activeTab === 'guides' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Categories */}
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <NeonCard key={cat.id} glowColor="orange" className="cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                          <cat.icon className="w-5 h-5 text-orange-400" />
                        </div>
                        <span className="text-white font-medium">{cat.label}</span>
                        <ChevronRight className="w-4 h-4 text-gray-500 ml-auto" />
                      </div>
                    </NeonCard>
                  ))}
                </div>

                {/* Guides List */}
                <div className="lg:col-span-2 space-y-4">
                  {filteredGuides.map((guide, i) => (
                    <NeonCard key={i} glowColor="blue" hoverEffect={true}>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">{guide.title}</h3>
                          <p className="text-gray-400 text-sm mb-2">{guide.description}</p>
                          <span className="text-xs text-orange-400">{guide.duration}</span>
                        </div>
                        <ExternalLink className="w-5 h-5 text-gray-500" />
                      </div>
                    </NeonCard>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'tutorials' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {tutorials.map((tutorial, i) => (
                  <NeonCard key={i} glowColor="purple" hoverEffect={true}>
                    <div className="aspect-video bg-[#1a1a1a] rounded-xl flex items-center justify-center text-4xl mb-4">
                      {tutorial.thumbnail}
                    </div>
                    <h3 className="text-white font-medium mb-1">{tutorial.title}</h3>
                    <span className="text-sm text-gray-500">{tutorial.duration}</span>
                  </NeonCard>
                ))}
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="max-w-3xl space-y-4">
                {faqs.map((faq, i) => (
                  <NeonCard key={i} glowColor="green">
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-green-400 font-bold text-sm">Q</span>
                      </div>
                      <div>
                        <h3 className="text-white font-medium mb-2">{faq.q}</h3>
                        <p className="text-gray-400 text-sm">{faq.a}</p>
                      </div>
                    </div>
                  </NeonCard>
                ))}
              </div>
            )}
          </motion.div>

          {/* Support CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <NeonCard glowColor="orange">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Need more help?</h3>
                    <p className="text-gray-400">Our support team is available 24/7 to assist you</p>
                  </div>
                </div>
                <GlowButton>Contact Support</GlowButton>
              </div>
            </NeonCard>
          </motion.div>
        </main>
      </div>
    </div>
  )
}