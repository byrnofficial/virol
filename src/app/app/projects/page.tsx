'use client'

import { motion } from 'framer-motion'
import { 
  Plus, 
  Folder, 
  MoreVertical,
  Clock,
  Video,
  FileText,
  Image,
  ArrowUpRight
} from 'lucide-react'
import Link from 'next/link'
import { PageWrapper } from '@/components/dashboard/PageWrapper'

const projects = [
  {
    id: 1,
    name: 'Q1 Marketing Campaign',
    description: 'Social media content for product launch',
    type: 'mixed',
    items: 24,
    updated: '2 hours ago',
    status: 'active',
  },
  {
    id: 2,
    name: 'YouTube Growth Series',
    description: 'Weekly video content and shorts',
    type: 'video',
    items: 12,
    updated: '1 day ago',
    status: 'active',
  },
  {
    id: 3,
    name: 'X Threads Collection',
    description: 'Educational threads about AI tools',
    type: 'text',
    items: 8,
    updated: '3 days ago',
    status: 'draft',
  },
  {
    id: 4,
    name: 'Thumbnail Designs',
    description: 'A/B testing different thumbnail styles',
    type: 'design',
    items: 36,
    updated: '1 week ago',
    status: 'completed',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0
  }
}

export default function ProjectsPage() {
  return (
    <PageWrapper 
      title="My Projects" 
      subtitle="Organize and manage your content projects"
    >
      {/* Action Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-4">
          <span className="text-sm text-neutral-400">
            {projects.length} projects
          </span>
        </div>
        <Link 
          href="/app/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-400 text-black font-medium rounded-full transition-all duration-300 hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          New Project
        </Link>
      </motion.div>

      {/* Projects Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {/* New Project Card */}
        <motion.div variants={itemVariants}>
          <Link href="/app/projects/new">
            <div className="group h-full min-h-[200px] rounded-2xl border border-dashed border-white/20 bg-neutral-900/20 p-6 flex flex-col items-center justify-center gap-4 hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                <Plus className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-white font-medium">Create New Project</span>
              <span className="text-sm text-neutral-400 text-center">Start a new content project</span>
            </div>
          </Link>
        </motion.div>

        {/* Project Cards */}
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            variants={itemVariants}
            className="group"
          >
            <div className="relative overflow-hidden rounded-2xl bg-neutral-900/40 border border-white/10 p-6 hover:border-green-500/30 transition-all duration-300 hover:bg-neutral-900/60 h-full">
              {/* Gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                    {project.type === 'video' && <Video className="w-6 h-6 text-green-400" />}
                    {project.type === 'text' && <FileText className="w-6 h-6 text-green-400" />}
                    {project.type === 'design' && <Image className="w-6 h-6 text-green-400" />}
                    {project.type === 'mixed' && <Folder className="w-6 h-6 text-green-400" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      project.status === 'active' 
                        ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                        : project.status === 'draft'
                        ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                        : 'bg-neutral-500/10 text-neutral-400 border-neutral-500/20'
                    }`}>
                      {project.status}
                    </span>
                    <button className="p-1 rounded-lg hover:bg-white/10 text-neutral-400 hover:text-white transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-medium text-white mb-1 group-hover:text-green-300 transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-neutral-400 mb-4">{project.description}</p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2 text-sm text-neutral-400">
                    <Video className="w-4 h-4" />
                    <span>{project.items} items</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-neutral-500">
                    <Clock className="w-3 h-3" />
                    <span>{project.updated}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Recent Activity Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-12"
      >
        <div className="flex items-center gap-2 mb-6">
          <Clock className="w-4 h-4 text-green-400" />
          <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wider">Recent Activity</h2>
        </div>
        
        <div className="rounded-2xl bg-neutral-900/40 border border-white/10 p-6">
          <div className="space-y-4">
            {[
              { action: 'Created "Q1 Marketing Campaign" project', time: '2 hours ago', icon: Folder },
              { action: 'Added 3 videos to "YouTube Growth Series"', time: '5 hours ago', icon: Video },
              { action: 'Completed thumbnail designs', time: '1 day ago', icon: Image },
            ].map((activity, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0 last:pb-0 first:pt-0"
              >
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-xs text-neutral-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  )
}
