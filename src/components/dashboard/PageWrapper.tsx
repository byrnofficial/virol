'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Zap } from 'lucide-react'
import Link from 'next/link'

interface PageWrapperProps {
  children: ReactNode
  title: string
  subtitle?: string
  badge?: string
  showCredits?: boolean
}

export function PageWrapper({ 
  children, 
  title, 
  subtitle,
  badge,
  showCredits = true 
}: PageWrapperProps) {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Background Gradient - Same as homepage */}
      <div className="fixed top-0 w-full h-screen -z-10 opacity-30" style={{ 
        maskImage: 'linear-gradient(to bottom, transparent, black 0%, black 60%, transparent)', 
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 0%, black 60%, transparent)' 
      }}>
        <div className="-translate-x-1/2 blur-[120px] bg-green-900/30 w-[800px] h-[600px] rounded-full absolute top-0 left-1/2" />
        <div className="translate-x-1/4 blur-[100px] bg-emerald-900/20 w-[600px] h-[400px] rounded-full absolute top-40 right-0" />
      </div>

      <Sidebar />
      
      <div className="ml-16 min-h-screen transition-all duration-300">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#050505]/50 backdrop-blur-xl sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-medium text-white tracking-tight">{title}</h1>
            {badge && (
              <span className="px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 text-xs border border-green-500/20 font-medium">
                {badge}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            {showCredits && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                <Zap className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-400 font-medium">1,250 credits</span>
              </div>
            )}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
          </div>
        </header>
        
        <main className="p-6 max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h1 className="text-3xl sm:text-4xl font-medium text-white tracking-tight mb-2">
              {title}
            </h1>
            {subtitle && (
              <p className="text-neutral-400 text-lg">
                {subtitle}
              </p>
            )}
          </motion.div>

          {children}
        </main>
      </div>
    </div>
  )
}
