'use client'

import { motion } from 'framer-motion'
import { Upload, Sparkles, Calendar, TrendingUp, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Connect Your Brand',
    description: 'Enter your website or social media URL. Our AI analyzes your brand voice, style, and existing content in seconds.',
    color: 'orange',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'AI Generates Content',
    description: 'Our AI creates weeks of tailored content—posts, videos, blogs, and ads—that matches your brand perfectly.',
    color: 'amber',
  },
  {
    number: '03',
    icon: Calendar,
    title: 'Schedule & Publish',
    description: 'Review, edit if needed, and schedule across all platforms. AI suggests optimal posting times for max engagement.',
    color: 'red',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Watch Engagement Grow',
    description: 'Track performance with real-time analytics. AI learns what works and continuously improves your content strategy.',
    color: 'orange',
  },
]

export function HowItWorks() {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-medium mb-6">
            Simple Process
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">How It </span>
            <span className="gradient-text-warm">Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From zero to content hero in four simple steps. No complex setup, no learning curve.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/50 via-amber-500/50 to-transparent hidden lg:block" />
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 1 ? 'lg:text-right' : ''}`}>
                  <div className={`inline-flex items-center gap-3 mb-4 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    <span className="text-6xl font-bold text-orange-500/20">{step.number}</span>
                    <div className={`w-14 h-14 rounded-2xl bg-${step.color}-500/20 flex items-center justify-center`}>
                      <step.icon className={`w-7 h-7 text-${step.color}-400`} />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-lg max-w-md">{step.description}</p>
                </div>

                {/* Center Point */}
                <div className="relative flex-shrink-0 hidden lg:block">
                  <div className="w-6 h-6 rounded-full bg-orange-500 border-4 border-[#0a0a0a] orange-glow" />
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <div className="bg-[#111111] rounded-2xl border border-orange-500/10 p-6 h-48 flex items-center justify-center">
                    <div className="text-center">
                      <step.icon className={`w-16 h-16 text-${step.color}-400 mx-auto mb-4 opacity-50`} />
                      <p className="text-gray-500 text-sm">Step {step.number} Preview</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}