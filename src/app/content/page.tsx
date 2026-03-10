'use client'

import { motion } from 'framer-motion'
import { FileText, Lightbulb, Zap } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { ContentCreator } from '@/components/content/ContentCreator'
import { NeonCard } from '@/components/ui/NeonCard'

const templates = [
  { title: 'Product Launch', description: 'Announce new products with impact' },
  { title: 'How-To Guide', description: 'Educational step-by-step content' },
  { title: 'Case Study', description: 'Showcase customer success stories' },
  { title: 'Industry News', description: 'Commentary on trending topics' },
  { title: 'Listicle', description: 'Top 10 style engaging posts' },
  { title: 'Comparison', description: 'Product vs product analysis' },
]

export default function ContentPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-[260px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-cyan-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">AI Content Creator</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Generate blog posts, social copy, emails, and ad copy with AI.
            </p>
          </motion.div>

          <ContentCreator />

          {/* Templates & Tips */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Templates</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {templates.map((template, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-3 rounded-lg bg-[#0a0a0f] border border-cyan-500/10 hover:border-cyan-500/30 text-left transition-all"
                  >
                    <h4 className="text-sm font-medium text-white">{template.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{template.description}</p>
                  </motion.button>
                ))}
              </div>
            </NeonCard>

            <NeonCard glowColor="pink">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-pink-400" />
                <h3 className="text-lg font-semibold text-white">Pro Tips</h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">•</span>
                  Be specific about your target audience
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">•</span>
                  Include key points you want covered
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">•</span>
                  Mention desired word count for better results
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">•</span>
                  Use the regenerate button for variations
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">•</span>
                  Always review and edit AI-generated content
                </li>
              </ul>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}