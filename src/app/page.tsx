'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-green-500/30 selection:text-green-200">
      {/* Background */}
      <div className="fixed top-0 w-full h-screen -z-10 opacity-50 brightness-75" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)' }}>
        <div className="top-0 w-full -z-10 absolute h-full">
          <div data-us-project="inzENTvhzS9plyop7Z6g" className="absolute w-full h-full left-0 top-0 -z-10"></div>
          <script dangerouslySetInnerHTML={{
            __html: `!function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head || document.body).appendChild(i)}}();`
          }} />
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed z-50 bg-[#050505]/80 w-full border-white/5 border-b top-0 backdrop-blur-md">
        <div className="flex h-16 max-w-7xl mx-auto px-6 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-display font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">
              Virol.io
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-xs font-medium text-neutral-400">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#integrations" className="hover:text-white transition-colors">Platforms</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="#community" className="hover:text-white transition-colors">Community</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="text-xs font-medium text-neutral-400 hover:text-white transition-colors hidden sm:block">
              Log in
            </Link>
            <Link href="/login" className="relative border-gradient bg-transparent hover:bg-white/10 transition-colors text-xs font-medium text-white rounded-full px-4 py-1.5 border border-white/20">
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="overflow-hidden pt-32 pb-20 relative">
        <div className="-translate-x-1/2 blur-[100px] pointer-events-none -z-10 bg-green-900/20 w-[1000px] h-[400px] rounded-full absolute top-0 left-1/2"></div>

        <div className="sm:px-6 lg:px-8 flex flex-col z-10 text-center max-w-7xl mx-auto px-6 relative items-center">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex mb-6 items-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm border-green-500/20 bg-green-500/10 text-green-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-green-400"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              New: AI Video Reel Generator
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="sm:text-6xl lg:text-7xl leading-[1.1] text-5xl font-medium text-white tracking-tighter mb-6"
          >
            Where content becomes <br className="hidden sm:block" /> 
            <span className="text-green-300">a viral engine.</span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="sm:text-lg leading-relaxed text-base text-neutral-400 max-w-2xl mt-4 mx-auto"
          >
            The all-in-one AI marketing tool that builds self-sustaining growth loops. Generate video, text, and SEO content across all platforms. Replace your marketing agency today.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-6 mt-10 items-center justify-center"
          >
            <Link href="/login" className="group overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 rounded-full relative shadow-2xl block">
              <div className="relative z-10 flex gap-3 p-1 pr-6 items-center bg-gradient-to-r from-green-500 to-green-600 rounded-full">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 group-hover:text-white transition-all duration-300 shadow-inner text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                  </svg>
                </div>
                <span className="text-sm font-medium tracking-tight text-white transition-colors">
                  Start Free Trial
                </span>
              </div>
            </Link>

            <Link href="#features" className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              <span className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_75%,#ffffff_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
              <span className="absolute inset-0 rounded-full bg-white/10 transition-opacity duration-300 group-hover:opacity-0"></span>
              <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-neutral-900 to-black px-5 py-2.5 text-sm font-medium text-neutral-400 transition-colors duration-300 group-hover:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                See How It Works
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="bg-neutral-900/50 border-white/5 border-t py-24" id="integrations">
        <div className="sm:px-6 lg:px-8 max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ring-1 uppercase tracking-tight font-medium bg-green-400/10 text-green-300 ring-green-300/20">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
              Ecosystem
            </span>
            <h2 className="sm:text-5xl text-4xl font-medium text-white tracking-tight mt-6 mb-4">
              Deploy everywhere <span className="text-green-300">instantly.</span>
            </h2>
            <p className="text-base text-neutral-400 max-w-2xl mt-3 mx-auto">
              Connect Virol.io directly to your social platforms. Publish videos to YouTube, reels to Instagram, and threads to X—all synchronized to maximize reach.
            </p>
          </div>

          <div className="max-w-4xl mt-16 mx-auto relative">
            <div className="flex items-center justify-center gap-6 sm:gap-10 opacity-70">
              {/* Platform Icons */}
              {['X', 'Instagram', 'YouTube', 'LinkedIn', 'TikTok'].map((platform) => (
                <span key={platform} className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition-colors">
                  <span className="text-white text-xs font-medium">{platform[0]}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto py-24 px-6" id="features">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            The Viral Growth Arsenal
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            Everything you need to build a self-sustaining user acquisition loop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Short-form Video AI', desc: 'Generate high-retention TikToks, Reels, and Shorts from simple text prompts.', img: 'video' },
            { title: 'Viral Thread Generator', desc: 'Craft engaging X threads and LinkedIn posts designed to maximize algorithmic reach.', img: 'social' },
            { title: 'SEO Content Engine', desc: 'Produce rank-ready blog posts and YouTube descriptions with automated keyword optimization.', img: 'seo' },
          ].map((feature, i) => (
            <div key={i} className="group border border-white/10 relative rounded-2xl bg-neutral-900/40 p-6 hover:bg-neutral-900/60 transition-colors">
              <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-neutral-800">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-teal-500/20"></div>
                <div className="absolute top-3 left-3 bg-black/50 backdrop-blur text-[10px] font-medium px-2 py-1 rounded border border-white/10 uppercase tracking-widest text-white">
                  {feature.img}
                </div>
              </div>
              <h3 className="text-xl font-medium text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-neutral-400 mb-4">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 max-w-7xl mx-auto px-6 border-t border-white/5 bg-neutral-900/10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            Simple, transparent pricing.
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            Scale your content engine without scaling your headcount.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {[
            { name: 'Bronze', price: '$29', features: ['50 AI Generation Credits', '2 Social Profiles Linked', 'Basic Text Generation', 'Standard Support'] },
            { name: 'Silver', price: '$79', features: ['200 AI Generation Credits', '5 Social Profiles Linked', 'AI Video Reel Generation', 'Advanced Viral Analytics', 'Priority Support'], popular: true },
            { name: 'Professional', price: '$199', features: ['Unlimited AI Credits', 'Unlimited Profiles', 'Custom Generation Workflows', 'Developer API Access', 'Dedicated Success Manager'] },
          ].map((plan, i) => (
            <div key={i} className={`rounded-3xl border ${plan.popular ? 'border-green-500/30 bg-neutral-900/80 shadow-2xl shadow-green-900/20' : 'border-white/10 bg-neutral-900/40'} p-8 backdrop-blur-sm relative`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-green-500 text-black text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">Most Popular</span>
                </div>
              )}
              <h3 className="text-lg font-medium text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-medium text-white">{plan.price}</span><span className="text-neutral-500 text-sm">/mo</span>
              </div>
              <Link href="/login" className={`block w-full py-2.5 px-4 text-center rounded-full text-sm font-medium transition-colors mb-8 ${plan.popular ? 'bg-green-500 hover:bg-green-400 text-black shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'bg-white/5 hover:bg-white/10 border border-white/10 text-white'}`}>
                {plan.popular ? 'Start Free Trial' : 'Get Started'}
              </Link>
              <ul className="space-y-4 text-sm text-neutral-300">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <svg className="text-green-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <section className="sm:px-6 lg:px-8 md:py-20 w-full max-w-7xl border-white/5 border-t mx-auto py-14 px-4">
        <div className="relative pt-20">
          <div className="flex items-center justify-center">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-wide border rounded-full px-3 py-1 text-neutral-300/80 bg-white/5 border-white/10">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-300"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              Start Your Viral Engine
            </span>
          </div>

          <div className="text-center max-w-3xl mt-6 mx-auto">
            <h2 className="md:text-6xl text-4xl font-medium text-white tracking-tight">
              Ready to automate
            </h2>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white mt-1">
              your <span className="bg-clip-text italic font-serif bg-gradient-to-r from-white text-transparent via-green-300 to-teal-300">growth?</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-neutral-400">
              Join leading brands generating massive user acquisition through AI-driven content loops.
            </p>

            <div className="relative inline-block group mt-8">
              <Link href="/login" className="z-10 overflow-hidden transition-all duration-300 ease-out hover:scale-105 active:scale-95 text-white bg-[#0A0A0A] border-white/20 border rounded-xl px-8 py-3 relative hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] shadow-[0_0_20px_rgba(34,197,94,0.15)] flex items-center">
                <span className="relative z-10 inline-flex items-center gap-2 font-medium">
                  Start Free Trial
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 ease-out group-hover:translate-x-1"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </span>
              </Link>
            </div>
          </div>
        </div>

        <footer className="pt-10 mt-16 border-t border-white/10">
          <div className="flex gap-4 flex-wrap items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="text-xl font-display font-medium tracking-tight text-white">Virol.io</span>
            </Link>
            <div className="flex items-center gap-4 text-neutral-400">
              <span className="hover:text-white transition-colors cursor-pointer">LinkedIn</span>
              <span className="hover:text-white transition-colors cursor-pointer">X</span>
              <span className="hover:text-white transition-colors cursor-pointer">Instagram</span>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between text-xs text-neutral-500 flex-wrap gap-4">
            <span>© 2025 Virol.io. All rights reserved.</span>
            <span>The AI Marketing Engine.</span>
          </div>
        </footer>
      </section>
    </div>
  )
}
