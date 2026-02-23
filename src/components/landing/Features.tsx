'use client'

import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Zap, 
  Flame, 
  Clock, 
  TrendingUp, 
  Palette,
  Video,
  FileText,
  Target,
  BarChart3,
  Globe,
  Shield
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'AI Content Generation',
    description: 'Generate weeks of content in minutes. From blog posts to social media, our AI understands your brand voice.',
    color: 'from-orange-500 to-amber-500',
    stats: '10x Faster',
  },
  {
    icon: Video,
    title: 'Video Creation Suite',
    description: 'Auto-generate clips, add B-roll, and edit videos with AI assistance. No editing skills required.',
    color: 'from-red-500 to-orange-500',
    stats: '50+ Templates',
  },
  {
    icon: Target,
    title: 'Smart Scheduling',
    description: 'AI-optimized posting times across all platforms. Schedule once, post everywhere.',
    color: 'from-amber-500 to-yellow-500',
    stats: 'Best Time AI',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description: 'Track performance across all channels. Get actionable recommendations to improve engagement.',
    color: 'from-orange-500 to-red-500',
    stats: 'Real-time Data',
  },
  {
    icon: Globe,
    title: 'Multi-Platform',
    description: 'Manage all your social accounts in one place. Instagram, X, LinkedIn, Facebook, and more.',
    color: 'from-amber-500 to-orange-500',
    stats: '12 Platforms',
  },
  {
    icon: Shield,
    title: 'Brand Consistency',
    description: 'Maintain your brand voice across all content. AI learns and adapts to your style.',
    color: 'from-red-500 to-amber-500',
    stats: '100% On-Brand',
  },
]

export function Features() {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm font-medium mb-6">
            <Flame className="w-4 h-4" />
            Powerful Features
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Everything You Need to</span>
            <br />
            <span className="gradient-text-fire">Dominate Social Media</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From content creation to analytics, we have got you covered. 
            All the tools you need in one powerful platform.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-[#111111] rounded-3xl border border-orange-500/10 p-8 h-full overflow-hidden transition-all duration-500 hover:border-orange-500/30 hover:shadow-[0_0_40px_rgba(249,115,22,0.15)]">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Stats Badge */}
                <span className="absolute top-8 right-8 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-medium border border-orange-500/20">
                  {feature.stats}
                </span>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>

                {/* Learn More Link */}
                <div className="mt-6 flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">Learn more</span>
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}