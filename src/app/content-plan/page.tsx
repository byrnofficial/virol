'use client'

import { motion } from 'framer-motion'
import { Layers, Plus, CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function ContentPlanPage() {
  const contentPillars = [
    { name: 'AI & Technology', status: 'active', topics: 12 },
    { name: 'Marketing Strategy', status: 'active', topics: 8 },
    { name: 'Case Studies', status: 'planning', topics: 5 },
    { name: 'Industry News', status: 'active', topics: 15 },
  ]

  const upcomingContent = [
    { title: '10 AI Tools Every Marketer Needs', type: 'Blog Post', status: 'in-progress', due: 'Feb 25' },
    { title: 'Social Media Trends 2026', type: 'Video', status: 'planned', due: 'Feb 28' },
    { title: 'Email Automation Guide', type: 'Guide', status: 'review', due: 'Mar 1' },
    { title: 'Customer Success Story: TechCorp', type: 'Case Study', status: 'planned', due: 'Mar 5' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <div className="ml-[280px] min-h-screen">
        <Header />
        
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-600/20 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Content Plan</h1>
                  <p className="text-gray-400">Organize your content strategy and pillars</p>
                </div>
              </div>
              <GlowButton>
                <Plus className="w-4 h-4 mr-2" />
                New Content Pillar
              </GlowButton>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Content Pillars */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-lg font-semibold text-white">Content Pillars</h2>
              {contentPillars.map((pillar, i) => (
                <NeonCard key={i} glowColor="orange" hoverEffect={true}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-medium">{pillar.name}</h3>
                      <p className="text-sm text-gray-500">{pillar.topics} topics planned</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      pillar.status === 'active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {pillar.status}
                    </span>
                  </div>
                </NeonCard>
              ))}
            </div>

            {/* Upcoming Content */}
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-white mb-4">Upcoming Content</h2>
              <NeonCard glowColor="blue">
                <div className="space-y-4">
                  {upcomingContent.map((content, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-[#0a0a0a] rounded-xl">
                      <div className="flex items-center gap-4">
                        {content.status === 'in-progress' && <Clock className="w-5 h-5 text-amber-400" />}
                        {content.status === 'planned' && <AlertCircle className="w-5 h-5 text-gray-500" />}
                        {content.status === 'review' && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                        <div>
                          <h3 className="text-white font-medium">{content.title}</h3>
                          <p className="text-sm text-gray-500">{content.type} • Due {content.due}</p>
                        </div>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        content.status === 'in-progress' ? 'bg-amber-500/20 text-amber-400' :
                        content.status === 'review' ? 'bg-green-500/20 text-green-400' :
                        'bg-gray-700 text-gray-400'
                      }`}>
                        {content.status}
                      </span>
                    </div>
                  ))}
                </div>
              </NeonCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}