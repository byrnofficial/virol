'use client'

import { motion } from 'framer-motion'
import { Target, Zap, Users, Rocket, Sparkles, Shield } from 'lucide-react'
import { NeonCard } from '@/components/ui/NeonCard'

const stats = [
  { value: '10K+', label: 'Beta Signups', icon: Users },
  { value: '500+', label: 'Companies Waiting', icon: Rocket },
  { value: '50M+', label: 'Content Pieces Generated', icon: Sparkles },
  { value: '99.9%', label: 'Uptime Guaranteed', icon: Shield },
]

const values = [
  {
    icon: Target,
    title: 'Precision Marketing',
    description: 'AI-powered targeting that reaches the right audience at the right time with the right message.'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate months of content in minutes. From idea to publish, we\'re 100x faster than traditional methods.'
  },
  {
    icon: Users,
    title: 'Human-Centered AI',
    description: 'Our AI learns your brand voice and creates content that sounds authentically you, not robotic.'
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-orange-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            About NEXUS AI
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            The Future of Marketing is <span className="gradient-text-fire">Autonomous</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We\'re building the first AI-native marketing platform that doesn\'t just assist marketers—
            it replaces entire marketing teams with intelligent agents that work 24/7.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20">
              <stat.icon className="w-8 h-8 text-orange-400 mx-auto mb-4" />
              <p className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-orange-500/20 rounded-3xl blur-3xl" />
          <div className="relative bg-[#12121a]/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-orange-500/20">
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
              "We believe every business deserves a world-class marketing team,
              <span className="gradient-text-fire"> not just the ones that can afford it</span>."
            </h3>
            <p className="text-gray-400 text-center max-w-2xl mx-auto">
              NEXUS AI was founded by a team of marketers, engineers, and AI researchers who were 
              frustrated with the inefficiencies of traditional marketing workflows. We set out to 
              build something radical: a platform that handles everything from strategy to execution, 
              freeing humans to focus on what they do best—creative vision and big-picture thinking.
            </p>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {values.map((value, i) => (
            <NeonCard key={i} glowColor="orange" hoverEffect={true}>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-6">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
              <p className="text-gray-400">{value.description}</p>
            </NeonCard>
          ))}
        </motion.div>
      </div>
    </section>
  )
}