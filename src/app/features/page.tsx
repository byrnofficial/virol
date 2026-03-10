'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Video, Type, Search, TrendingUp, Calendar, Sparkles, Zap, 
  PenTool, BarChart3, Share2, Bot, ArrowRight, Flame
} from 'lucide-react';
import Link from 'next/link';
import { MarketingLayout } from '@/components/layout/MarketingLayout';
import { GlowButton } from '@/components/ui/GlowButton';

const features = [
  {
    title: 'AI Video Generation',
    description: 'Generate high-retention TikToks, Reels, and Shorts from simple text prompts or blog posts. Our AI understands viral formats and creates content that captures attention.',
    icon: Video,
    color: 'orange',
  },
  {
    title: 'Viral Thread Generator',
    description: 'Craft engaging X (Twitter) threads and LinkedIn posts designed to maximize algorithmic reach and engagement. A/B test hooks to find what resonates.',
    icon: Type,
    color: 'amber',
  },
  {
    title: 'SEO Content Engine',
    description: 'Produce rank-ready blog posts and YouTube descriptions with automated keyword optimization. Dominate search results organically.',
    icon: Search,
    color: 'orange',
  },
  {
    title: 'Viral Loop Analytics',
    description: 'Track which content turns views into actual user acquisition. Our analytics show you what works so you can double down on winning strategies.',
    icon: TrendingUp,
    color: 'amber',
  },
  {
    title: 'Cross-Platform Publishing',
    description: 'Auto-adapt a single idea into YouTube Shorts, X threads, and SEO blogs instantly. Schedule posts across all platforms from one dashboard.',
    icon: Share2,
    color: 'orange',
  },
  {
    title: 'AI Content Assistant',
    description: 'Get real-time suggestions for improving your content. Our AI analyzes trends and helps you stay ahead of the curve.',
    icon: Bot,
    color: 'amber',
  },
  {
    title: 'Smart Scheduling',
    description: 'Post at optimal times based on your audience activity. Maximize reach and engagement with data-driven timing.',
    icon: Calendar,
    color: 'orange',
  },
  {
    title: 'Performance Analytics',
    description: 'Deep insights into your content performance. Track growth, engagement, and ROI across all platforms in one place.',
    icon: BarChart3,
    color: 'amber',
  },
  {
    title: 'Content Writing',
    description: 'From blog posts to ad copy, generate high-converting content in seconds. Maintain your brand voice across all channels.',
    icon: PenTool,
    color: 'orange',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function FeaturesPage() {
  return (
    <MarketingLayout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 mb-8"
            >
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 text-sm font-medium">Powerful Capabilities</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              The Viral Growth{' '}
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Arsenal
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
            >
              Everything you need to build a self-sustaining user acquisition loop. 
              From AI content generation to cross-platform publishing.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/login">
                <GlowButton variant="primary" size="lg">
                  Start Creating
                  <ArrowRight className="w-5 h-5 ml-2" />
                </GlowButton>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 hover:bg-white/[0.07] transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-orange-400" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-200 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {feature.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10x', label: 'Faster Content Creation' },
              { value: '47K+', label: 'Active Creators' },
              { value: '1M+', label: 'Posts Generated' },
              { value: '98%', label: 'Customer Satisfaction' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-950/50 to-[#0a0a0a] border border-orange-500/20 p-12 md:p-16 text-center"
          >
            {/* Background Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/20 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 mb-6">
                <Zap className="w-4 h-4 text-orange-400" />
                <span className="text-orange-400 text-sm font-medium">Start Your Journey</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to automate your growth?
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
                Join thousands of creators and businesses using VIROL to scale their content and reach.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/login">
                  <GlowButton variant="primary" size="lg">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </GlowButton>
                </Link>
                <Link href="/pricing">
                  <GlowButton variant="outline" size="lg">
                    View Pricing
                  </GlowButton>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MarketingLayout>
  );
}
