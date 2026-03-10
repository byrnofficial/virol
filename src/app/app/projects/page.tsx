'use client'

import { motion } from 'framer-motion'
import { 
  Folder, 
  Plus, 
  Clock, 
  MoreVertical,
  Search,
  Filter
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'

const projects = [
  {
    id: 1,
    name: 'Fitness Motivation Series',
    description: '30-day workout challenge content',
    videos: 24,
    lastEdited: '2 hours ago',
    status: 'active',
  },
  {
    id: 2,
    name: 'Product Launch Q1',
    description: 'New feature announcement videos',
    videos: 8,
    lastEdited: '1 day ago',
    status: 'active',
  },
  {
    id: 3,
    name: 'Educational Content',
    description: 'Tutorial and how-to videos',
    videos: 45,
    lastEdited: '3 days ago',
    status: 'completed',
  },
  {
    id: 4,
    name: 'Holiday Campaign',
    description: 'Seasonal promotional content',
    videos: 12,
    lastEdited: '1 week ago',
    status: 'draft',
  },
]

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
          <h1 className="text-lg font-medium text-white">My Projects</h1>
          <Link href="/app/projects/new">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-black rounded-lg text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              New Project
            </motion.button>
          </Link>
        </header>

        <main className="p-6 max-w-7xl mx-auto">
          {/* Search and Filter */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-900/40 border border-white/10 rounded-xl text-white placeholder-neutral-500 focus:border-green-500 focus:outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-neutral-900/40 border border-white/10 rounded-xl text-white hover:bg-neutral-900/60 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* New Project Card */}
            <Link href="/app/projects/new">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="h-full min-h-[200px] border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-green-500/50 hover:bg-green-500/5 transition-all cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Plus className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-neutral-400 font-medium">Create New Project</span>
              </motion.div>
            </Link>

            {/* Project Cards */}
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:bg-neutral-900/60 transition-colors group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center">
                    <Folder className="w-6 h-6 text-green-400" />
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/5 rounded-lg">
                    <MoreVertical className="w-4 h-4 text-neutral-400" />
                  </button>
                </div>

                <h3 className="text-lg font-medium text-white mb-1">{project.name}</h3>
                <p className="text-neutral-400 text-sm mb-4">{project.description}</p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-neutral-500">
                    <span className="text-green-400 font-medium">{project.videos}</span>
                    <span>videos</span>
                  </div>
                  <div className="flex items-center gap-1 text-neutral-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{project.lastEdited}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                    project.status === 'active' 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : project.status === 'completed'
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-neutral-500/10 text-neutral-400 border border-neutral-500/20'
                  }`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
