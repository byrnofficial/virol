'use client'

import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, Users, Zap, Play, Youtube, Instagram, ArrowUpRight, Flame, Target, Rocket, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { AnimatedBackground } from '@/components/ui/AnimatedBackground'
import { GlowButton } from '@/components/ui/GlowButton'
import { WaitlistForm } from '@/components/landing/WaitlistForm'
import { LogoMarquee } from '@/components/landing/LogoMarquee'
import { FAQSection } from '@/components/landing/FAQSection'

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function AnimatedCounter({ value, suffix = '' }: { value: string; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="tabular-nums"
    >
      {value}{suffix}
    </motion.span>
  )
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <AnimatedBackground />
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-white py-2 px-4 text-center text-sm font-medium">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center gap-2"
        >
          <Flame className="w-4 h-4" />
          <span>47,293 creators are already scaling with VIROL</span>
        </motion.div>
      </div>
      
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-lg border-b border-orange-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text-fire">VIROL</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
              <a href="#growth" className="text-gray-400 hover:text-white transition-colors">Growth Engine</a>
              <a href="#results" className="text-gray-400 hover:text-white transition-colors">Results</a>
              <a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a>
            </div>

            <a href="#waitlist">
              <GlowButton size="sm">
                Start Scaling
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </GlowButton>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-orange-400 text-sm font-medium">Trusted by top growth teams</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
                <span className="text-white">Grow.</span>
                <br />
                <span className="gradient-text-fire">Scale.</span>
                <br />
                <span className="text-white">Market.</span>
                <br />
                <span className="text-2xl md:text-3xl text-gray-500 font-normal">All in One AI Dashboard.</span>
              </h1>
              
              <p className="text-xl text-gray-400 mb-8 max-w-lg">
                The complete AI-powered growth suite. Create content, automate distribution, 
                and scale your brand—without the bloat of ten different tools.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-gray-300 text-sm">AI Content</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <Zap className="w-4 h-4 text-orange-400" />
                  <span className="text-gray-300 text-sm">Auto-Distribution</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-300 text-sm">Unified Analytics</span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Waitlist Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              id="waitlist"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/30 to-amber-500/30 rounded-3xl blur-2xl opacity-50" />
                <div className="relative bg-[#12121a]/90 backdrop-blur-xl rounded-2xl p-8 border border-orange-500/20">
                  <WaitlistForm />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Growth Engine Section - Fixed Viral Loop */}
      <section id="growth" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Your <span className="gradient-text-fire">Growth Engine</span>
            </h2>
            <p className="text-xl text-gray-400">
              Create once. Distribute everywhere. Scale infinitely.
            </p>
          </motion.div>

          {/* Fixed Viral Loop Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-3xl blur-3xl" />
            <div className="relative bg-[#12121a] rounded-3xl p-8 md:p-12 border border-gray-800">
              {/* Steps Grid */}
              <div className="grid md:grid-cols-3 gap-8 relative">
                {/* Step 1 */}
                <div className="text-center relative">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-sm text-blue-400 font-semibold mb-2">STEP 1</div>
                  <h3 className="text-xl font-bold text-white mb-2">AI Creates</h3>
                  <p className="text-gray-400 text-sm">Generate viral-ready content, videos, and campaigns tailored to your brand voice</p>
                  
                  {/* Arrow to next */}
                  <div className="hidden md:block absolute top-10 -right-4 w-8">
                    <ArrowRight className="w-8 h-8 text-gray-600" />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="text-center relative">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/20">
                    <Rocket className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-sm text-purple-400 font-semibold mb-2">STEP 2</div>
                  <h3 className="text-xl font-bold text-white mb-2">Auto-Scale</h3>
                  <p className="text-gray-400 text-sm">Deploy across all channels at optimal times. Never miss a viral moment.</p>
                  
                  {/* Arrow to next */}
                  <div className="hidden md:block absolute top-10 -right-4 w-8">
                    <ArrowRight className="w-8 h-8 text-gray-600" />
                  </div>
                </div>

                {/* Step 3 */}
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4 shadow-lg shadow-orange-500/20">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-sm text-orange-400 font-semibold mb-2">STEP 3</div>
                  <h3 className="text-xl font-bold text-white mb-2">Optimize & Repeat</h3>
                  <p className="text-gray-400 text-sm">AI learns from performance data. Every cycle improves results.</p>
                </div>
              </div>

              {/* Bottom Loop Indicator */}
              <div className="mt-12 pt-8 border-t border-gray-800">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                    <Target className="w-5 h-5 text-green-400" />
                    <span className="text-green-400 font-semibold">Continuous Growth Loop</span>
                  </div>
                </div>
                <p className="text-center text-gray-500 mt-4 text-sm">
                  More content → More data → Better AI → More growth
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-3xl blur-2xl opacity-30" />
            <div className="relative bg-[#12121a] rounded-2xl overflow-hidden border border-gray-800">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a1a] border-b border-gray-800">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 mx-4 text-center">
                  <span className="text-gray-600 text-sm">app.virol.io/dashboard</span>
                </div>
              </div>
              
              <div className="aspect-video bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0">
                  <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
                  <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-2xl shadow-orange-500/30"
                >
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              One Dashboard. <span className="gradient-text-fire">Infinite Scale.</span>
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need to grow—unified in one powerful platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'AI Content Studio', desc: 'Generate blogs, videos, ads, and social posts that convert', icon: '✍️' },
              { title: 'Smart Distribution', desc: 'Auto-post to all platforms at peak engagement times', icon: '🚀' },
              { title: 'Video Engine', desc: 'Clip, edit, and optimize video content automatically', icon: '🎬' },
              { title: 'Growth Analytics', desc: 'Track ROI across all channels in real-time', icon: '📊' },
              { title: 'Audience Intelligence', desc: 'AI learns what your audience loves', icon: '🎯' },
              { title: 'Campaign Manager', desc: 'Run ads across Meta, Google, and more from one place', icon: '💰' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-[#12121a] border border-gray-800 hover:border-orange-500/30 transition-all hover:bg-[#1a1a1a]"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Real Teams. <span className="gradient-text-fire">Real Results.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah Chen', handle: '@sarahbuilds', growth: '+1.2M', metric: 'Monthly Reach', quote: 'VIROL replaced our entire content team. Best investment we made.' },
              { name: 'Marcus Johnson', handle: '@mjmedia', growth: '340%', metric: 'Engagement Rate', quote: 'Our content output increased 10x with the same team size.' },
              { name: 'Elena Rodriguez', handle: '@elenatech', growth: '$2.4M', metric: 'Revenue Growth', quote: 'The ROI is insane. Paid for itself in the first month.' },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-6 rounded-2xl bg-[#12121a] border border-gray-800"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-500" />
                  <div>
                    <p className="text-white font-semibold">{testimonial.name}</p>
                    <p className="text-gray-500 text-sm">{testimonial.handle}</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-400 font-bold">{testimonial.growth}</span>
                  <span className="text-gray-500 text-sm">{testimonial.metric}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Ready to <span className="gradient-text-fire">Scale?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-4">
              Join 47,293 brands growing with VIROL.
            </p>
            <p className="text-lg text-orange-400 mb-8">
              Limited spots available. Price increases soon.
            </p>
            <a href="#waitlist">
              <GlowButton size="lg">
                <Flame className="w-5 h-5 mr-2" />
                Start Scaling Now
              </GlowButton>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Social Footer */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-6">
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500/30 transition-all">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all">
              <XIcon className="w-5 h-5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-pink-500 hover:border-pink-500/30 transition-all">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
          <p className="text-gray-600 text-sm">© 2026 VIROL. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
