'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Video,
  Plus,
  Wand2,
  FolderOpen,
  Library,
  Twitter,
  Settings,
  LogOut,
  Link as LinkIcon,
  Zap,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href: string
  highlight?: boolean
}

interface MenuGroup {
  title: string
  items: MenuItem[]
}

const menuGroups: MenuGroup[] = [
  {
    title: 'Home',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/app' },
      { icon: FolderOpen, label: 'My Projects', href: '/app/projects' },
      { icon: Library, label: 'Media Library', href: '/app/media-library' },
    ]
  },
  {
    title: 'Video',
    items: [
      { icon: Plus, label: 'Create Short', href: '/app/shorts/create', highlight: true },
      { icon: Wand2, label: 'Thumbnail Express', href: '/app/shorts/thumbnail' },
      { icon: Video, label: 'My Videos', href: '/app/videos' },
    ]
  },
  {
    title: 'Social Media',
    items: [
      { icon: Twitter, label: 'X Automation', href: '/app/x-automation' },
    ]
  }
]

const bottomItems: MenuItem[] = [
  { icon: LinkIcon, label: 'Connected Accounts', href: '/app/accounts' },
  { icon: Zap, label: 'Credits', href: '/app/settings?tab=billing' },
  { icon: Settings, label: 'Settings', href: '/app/settings' },
]

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const pathname = usePathname()
  
  const isExpanded = !isCollapsed || isHovered

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-[#050505] border-r border-white/10 flex flex-col transition-all duration-300 z-50 ${
        isExpanded ? 'w-64' : 'w-16'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-white/10">
        <Link href="/app" className="flex items-center justify-center">
          {isExpanded ? (
            <span className="text-xl font-display font-medium tracking-tight text-white">
              Virol.io
            </span>
          ) : (
            <span className="text-xl font-bold text-green-500">V</span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-2">
        {menuGroups.map((group) => (
          <div key={group.title} className="mb-6">
            {/* Group Header */}
            <div className={`
              flex items-center gap-2 px-3 py-2 text-xs font-medium text-neutral-500 uppercase tracking-wider
              ${!isExpanded ? 'justify-center' : ''}
            `}>
              {isExpanded ? (
                <span className="flex-1 text-left">{group.title}</span>
              ) : (
                <div className="w-1 h-1 rounded-full bg-neutral-600" />
              )}
            </div>
            
            {/* Group Items */}
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                return (
                  <Link href={item.href} key={item.href}>
                    <motion.div
                      whileHover={{ x: 2 }}
                      className={`
                        flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 relative group
                        ${item.highlight 
                          ? 'bg-green-500 text-white shadow-lg shadow-green-500/25' 
                          : isActive 
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                            : 'text-neutral-400 hover:text-white hover:bg-white/5'
                        }
                      `}
                    >
                      <item.icon className={`w-5 h-5 flex-shrink-0 ${item.highlight ? 'text-white' : ''}`} />
                      
                      {/* Tooltip for collapsed state */}
                      {!isExpanded && (
                        <div className="absolute left-full ml-2 px-3 py-1.5 bg-neutral-900 border border-white/10 rounded-lg text-sm text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-xl">
                          {item.label}
                        </div>
                      )}
                      
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            className="text-sm font-medium flex-1 overflow-hidden whitespace-nowrap"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10 py-4 px-2">
        {bottomItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link href={item.href} key={item.href}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 mb-1 relative group
                  ${isActive 
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                
                {!isExpanded && (
                  <div className="absolute left-full ml-2 px-3 py-1.5 bg-neutral-900 border border-white/10 rounded-lg text-sm text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-xl">
                    {item.label}
                  </div>
                )}
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-medium overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          )
        })}
        
        {/* Logout */}
        <motion.button
          whileHover={{ x: 2 }}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-neutral-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200 mt-2 relative group"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          
          {!isExpanded && (
            <div className="absolute left-full ml-2 px-3 py-1.5 bg-neutral-900 border border-white/10 rounded-lg text-sm text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-xl">
              Logout
            </div>
          )}
          
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="text-sm font-medium overflow-hidden whitespace-nowrap"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </aside>
  )
}
