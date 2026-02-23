'use client'

import { motion } from 'framer-motion'
import { 
  Video, 
  FileText, 
  Twitter, 
  Image, 
  Mail,
  Sparkles,
  ArrowRight,
  Crosshair,
  Search,
  Target,
  Calendar
} from 'lucide-react'
import Link from 'next/link'

const quickActions = [
  // Video
  {
    icon: Video,
    title: 'Clip Video',
    description: 'Extract viral moments',
    href: '/app/video-clipping',
    color: 'from-pink-500 to-purple-600',
    iconColor: 'text-pink-400',
    group: 'Video',
  },
  // Content Creation
  {
    icon: FileText,
    title: 'Create Content',
    description: 'AI blog & social posts',
    href: '/app/content',
    color: 'from-purple-500 to-indigo-600',
    iconColor: 'text-purple-400',
    group: 'Content',
  },
  {
    icon: Crosshair,
    title: 'Hunt Leads',
    description: 'Find prospects',
    href: '/app/hunter',
    color: 'from-red-500 to-orange-600',
    iconColor: 'text-red-400',
    group: 'Content',
  },
  {
    icon: Search,
    title: 'SEO Check',
    description: 'Optimize content',
    href: '/app/seo',
    color: 'from-green-500 to-cyan-600',
    iconColor: 'text-green-400',
    group: 'Content',
  },
  // Social Media
  {
    icon: Twitter,
    title: 'Post to X',
    description: 'Schedule & automate',
    href: '/app/x-manager',
    color: 'from-blue-500 to-cyan-600',
    iconColor: 'text-blue-400',
    group: 'Social',
  },
  {
    icon: Calendar,
    title: 'Schedule',
    description: 'Plan content calendar',
    href: '/app/scheduler',
    color: 'from-cyan-500 to-blue-600',
    iconColor: 'text-cyan-400',
    group: 'Social',
  },
  {
    icon: Target,
    title: 'Create Ads',
    description: 'Launch campaigns',
    href: '/app/ads',
    color: 'from-green-500 to-emerald-600',
    iconColor: 'text-green-400',
    group: 'Social',
  },
  // Email
  {
    icon: Mail,
    title: 'Send Campaign',
    description: 'Email automation',
    href: '/app/email',
    color: 'from-blue-600 to-indigo-600',
    iconColor: 'text-blue-400',
    group: 'Email',
  },
  // Design
  {
    icon: Image,
    title: 'Generate Visuals',
    description: 'AI graphics & designs',
    href: '/app/design',
    color: 'from-pink-500 to-rose-600',
    iconColor: 'text-pink-400',
    group: 'Design',
  },
  // AI Assistant
  {
    icon: Sparkles,
    title: 'AI Assistant',
    description: 'Ask anything',
    href: '#',
    color: 'from-yellow-500 to-orange-600',
    iconColor: 'text-yellow-400',
    group: 'AI',
  },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {quickActions.map((action, index) => (
        <motion.div
          key={action.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Link href={action.href}>
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-xl bg-[#12121a]/80 backdrop-blur-xl border border-cyan-500/10 p-4 hover:border-cyan-500/30 transition-all duration-300 h-full"
            >
              {/* Hover Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} bg-opacity-20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className={`w-5 h-5 ${action.iconColor}`} />
                </div>
                
                <h4 className="text-sm font-semibold text-white mb-1">{action.title}</h4>
                <p className="text-xs text-gray-500 mb-2">{action.description}</p>
                
                <div className="flex items-center text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Start</span>
                  <ArrowRight className="w-3 h-3 ml-1" />
                </div>
              </div>
            </motion.div>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}