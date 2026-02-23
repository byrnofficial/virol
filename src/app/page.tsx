'use client'

import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, Users, Zap, Play, Youtube, Instagram, ArrowUpRight, Flame, Target, Rocket } from 'lucide-react'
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

// Animated counter component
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
      
      {/* Top Banner - Social Proof */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-white py-2 px-4 text-center text-sm font-medium">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center gap-2"
        >
          <Flame className="w-4 h-4" />
          <span>47,293 creators are already going viral with VIROL</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">Join them today</span>
        </motion.div>
      </div>
      
      {/* Nav */}
      <nav className="fixed top-8 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-lg border-b border-orange-500/10">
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
              <a href="#viral-loop" className="text-gray-400 hover:text-white transition-colors">Viral Loop</a>
              <a href="#results" className="text-gray-400 hover:text-white transition-colors">Results</a>
              <a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a>
            </div>

            <GlowButton size="sm">
              Start Going Viral
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </GlowButton>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Live Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-8 mb-12 py-6 border-y border-gray-800"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                <AnimatedCounter value="47,293" />
              </div>
              <div className="text-sm text-gray-500">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">
                <AnimatedCounter value="2.4M+" />
              </div>
              <div className="text-sm text-gray-500">Viral Posts Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400">
                <AnimatedCounter value="890M+" />
              </div>
              <div className="text-sm text-gray-500">Total Views Generated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">
                <AnimatedCounter value="12.5x" />
              </div>
              <div className="text-sm text-gray-500">Avg. Growth Rate</div>
            </div>
          </motion.div>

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
                <span className="text-orange-400 text-sm font-medium">Used by top creators worldwide</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
                <span className="text-white">The Content</span>
                <br />
                <span className="gradient-text-fire">Viral Machine</span>
                <br />
                <span className="text-3xl md:text-4xl text-gray-500 font-normal">That Markets Itself</span>
              </h1>
              
              <p className="text-xl text-gray-400 mb-8 max-w-lg">
                VIROL creates, optimizes, and distributes your content across all platforms. 
                Every post becomes a viral loop. Every view attracts more views.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-gray-300 text-sm">Auto-Viral</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <Zap className="w-4 h-4 text-orange-400" />
                  <span className="text-gray-300 text-sm">Self-Marketing</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-300 text-sm">Infinite Reach</span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Waitlist Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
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

      {/* The Viral Loop Graphic */}
      <section id="viral-loop" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              The <span className="gradient-text-fire">Self-Fueling</span> Viral Loop
            </h2>
            <p className="text-xl text-gray-400">
              Every piece of content VIROL creates markets the next. Infinite growth, zero effort.
            </p>
          </motion.div>

          {/* Viral Loop Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-3xl blur-3xl" />
            <div className="relative bg-[#12121a] rounded-3xl p-8 md:p-12 border border-gray-800">
              <div className="grid md:grid-cols-4 gap-6 items-center">
                {/* Step 1 */}
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">AI Creates</h3>
                  <p className="text-gray-400 text-sm">Viral-optimized content tailored to your audience</p>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex justify-center">
                  <div className="w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full relative">
                    <div className="absolute right-0 -top-1.5 w-4 h-4 bg-purple-500 rounded-full" />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                    <Rocket className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Auto-Distributes</h3>
                  <p className="text-gray-400 text-sm">Posts to all platforms at optimal viral times</p>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex justify-center">
                  <div className="w-full h-1 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full relative">
                    <div className="absolute right-0 -top-1.5 w-4 h-4 bg-orange-500 rounded-full" />
                  </div>
                </div>

                {/* Step 3 */}
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Audience Grows</h3>
                  <p className="text-gray-400 text-sm">New followers become content amplifiers</p>
                </div>

                {/* Arrow connecting back */}
                <div className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8">
                  <div className="flex flex-col items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-orange-500 to-green-500" />
                    <div className="w-4 h-4 bg-green-500 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Center Badge */}
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                  <Target className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-semibold">Loop Repeats → More Growth → More Content</span>
                </div>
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

                <div className="absolute inset-0 pointer-events-none opacity-30">
                  <div className="absolute top-8 left-8 right-8 h-12 bg-white/5 rounded-lg" />
                  <div className="absolute top-28 left-8 w-64 bottom-8 bg-white/5 rounded-lg" />
                  <div className="absolute top-28 left-80 right-8 bottom-8 bg-white/5 rounded-lg" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logo Marquee */}
      <LogoMarquee />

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
              Create Once. <span className="gradient-text-fire">Viral Everywhere.</span>
            </h2>
            <p className="text-xl text-gray-400">
              One dashboard. Infinite distribution. Self-perpetuating growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Viral AI Writer', desc: 'Creates content proven to go viral in your niche', icon: '✍️' },
              { title: 'Auto-Clipper', desc: 'Turns long content into viral short-form', icon: '✂️' },
              { title: 'Smart Poster', desc: 'Posts at optimal viral times automatically', icon: '📱' },
              { title: 'Growth Analytics', desc: 'Predicts viral potential before posting', icon: '📊' },
              { title: 'Viral Remix', desc: 'Recreates your top-performing content', icon: '🔄' },
              { title: 'Audience Loop', desc: 'Turns viewers into content amplifiers', icon: '🔄' },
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
              Real Results. <span className="gradient-text-fire">Real Viral Growth.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah Chen', handle: '@sarahbuilds', growth: '+1.2M', platform: 'TikTok', quote: 'VIROL turned my side project into my full-time income.' },
              { name: 'Marcus Johnson', handle: '@mjmedia', growth: '+890K', platform: 'Instagram', quote: 'My content reaches 10x more people with zero extra work.' },
              { name: 'Elena Rodriguez', handle: '@elenatech', growth: '+2.1M', platform: 'YouTube', quote: 'The viral loop just keeps building. Insane growth.' },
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
                  <span className="text-green-400 font-bold">{testimonial.growth} followers</span>
                  <span className="text-gray-500 text-sm">{testimonial.platform}</span>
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
              Ready to Go <span className="gradient-text-fire">Viral?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-4">
              Join 47,293 creators already using VIROL.
            </p>
            <p className="text-lg text-orange-400 mb-8">
              Limited spots available. Price increases soon.
            </p>
            <GlowButton size="lg">
              <Flame className="w-5 h-5 mr-2" />
              Start Going Viral
            </GlowButton>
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
