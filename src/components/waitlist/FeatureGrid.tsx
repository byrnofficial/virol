'use client'

import { motion } from 'framer-motion'
import { 
  Video, 
  Wand2, 
  PenTool, 
  Twitter, 
  FileText, 
  Search, 
  Calendar, 
  Target,
  BarChart3,
  Palette,
  Mail,
  Zap,
  Crosshair,
  Users,
  Megaphone,
  Film
} from 'lucide-react'
import { NeonCard } from '@/components/ui/NeonCard'

const productGroups = [
  {
    title: 'Social Media',
    description: 'Manage, schedule, and optimize your social presence',
    icon: Users,
    color: 'cyan' as const,
    features: [
      { icon: Twitter, title: 'X Manager', description: 'AI-powered posting, analytics, and growth tools' },
      { icon: Calendar, title: 'Social Scheduler', description: 'AI-optimized posting times and captions' },
      { icon: Target, title: 'Ad Campaign Manager', description: 'Optimize ads and audience targeting' },
    ]
  },
  {
    title: 'Email',
    description: 'Automated email campaigns that convert',
    icon: Mail,
    color: 'blue' as const,
    features: [
      { icon: Mail, title: 'Email Automation', description: 'Personalized campaigns and A/B testing' },
    ]
  },
  {
    title: 'Content Creation',
    description: 'AI-powered content at scale',
    icon: FileText,
    color: 'purple' as const,
    features: [
      { icon: FileText, title: 'AI Content Creator', description: 'Generate blogs, social copy, and emails' },
      { icon: Search, title: 'SEO Optimizer', description: 'AI-powered keyword analysis and optimization' },
      { icon: Palette, title: 'Visual Design', description: 'AI-generated graphics and infographics' },
      { icon: BarChart3, title: 'Market Research', description: 'Automated competitor analysis and trends' },
      { icon: Crosshair, title: 'Hunter', description: 'AI lead generation and prospecting' },
    ]
  },
  {
    title: 'Video',
    description: 'Professional video creation with AI',
    icon: Film,
    color: 'pink' as const,
    features: [
      { icon: Video, title: 'AI Video Clipping', description: 'Automatically extract viral moments' },
      { icon: Wand2, title: 'B-Roll Generation', description: 'AI-generated footage to enhance videos' },
      { icon: PenTool, title: 'Smart Video Editor', description: 'Drag-and-drop editing with AI assistance' },
    ]
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function FeatureGrid() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">One Platform.</span>
            <br />
            <span className="text-white">Four Powerful Categories.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Replace your entire marketing team with AI-powered tools organized by function.
          </p>
        </motion.div>

        <div className="space-y-16">
          {productGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.2 }}
            >
              {/* Group Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${group.color}-500/20 to-${group.color}-600/20 flex items-center justify-center`}>
                  <group.icon className={`w-6 h-6 text-${group.color}-400`} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{group.title}</h3>
                  <p className="text-gray-400">{group.description}</p>
                </div>
              </div>

              {/* Group Features */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {group.features.map((feature, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <NeonCard glowColor={group.color} className="h-full group">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${group.color}-500/20 to-${group.color}-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className={`w-6 h-6 text-${group.color}-400`} />
                      </div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {feature.description}
                      </p>
                    </NeonCard>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}