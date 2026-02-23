'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Video, 
  Wand2, 
  Scissors,
  Twitter,
  FileText,
  Search,
  Calendar,
  Target,
  BarChart3,
  Palette,
  Mail,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Crosshair,
  Users,
  Briefcase,
  Image,
  Layers,
  Zap,
  Gift,
  HelpCircle,
  BookOpen,
  Plus,
  Bookmark,
  Sliders,
  Puzzle
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Main navigation groups
const mainNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/app' },
  { icon: Calendar, label: 'Content Calendar', href: '/app/calendar' },
  { icon: Layers, label: 'Content Plan', href: '/app/content-plan' },
  { icon: Briefcase, label: 'Brand Kit', href: '/app/brand-kit' },
  { icon: BarChart3, label: 'Insights', href: '/app/insights' },
]

// Creation tools
const creationItems = [
  { icon: FileText, label: 'Content Creator', href: '/app/content' },
  { icon: Video, label: 'Video Clipping', href: '/app/video-clipping' },
  { icon: Wand2, label: 'B-Roll Gen', href: '/app/broll' },
  { icon: Scissors, label: 'Video Editor', href: '/app/editor' },
  { icon: Palette, label: 'Visual Design', href: '/app/design' },
]

// Social & Distribution
const socialItems = [
  { icon: Twitter, label: 'X Manager', href: '/app/x-manager' },
  { icon: Calendar, label: 'Scheduler', href: '/app/scheduler' },
  { icon: Target, label: 'Ad Manager', href: '/app/ads' },
  { icon: Mail, label: 'Email Automation', href: '/app/email' },
]

// Research & Optimization
const researchItems = [
  { icon: Search, label: 'SEO Optimizer', href: '/app/seo' },
  { icon: Crosshair, label: 'Hunter', href: '/app/hunter' },
  { icon: BarChart3, label: 'Market Research', href: '/app/research' },
]

// Resources
const resourceItems = [
  { icon: Image, label: 'Media Library', href: '/app/media-library' },
  { icon: Bookmark, label: 'Saved Content', href: '/app/saved' },
  { icon: Sliders, label: 'Preferences', href: '/app/preferences' },
  { icon: Puzzle, label: 'Integrations', href: '/app/integrations' },
]

// Community
const communityItems = [
  { icon: Users, label: 'Community', href: '/app/community' },
  { icon: Gift, label: 'Refer & Earn', href: '/app/refer' },
  { icon: Plus, label: 'Invite Team', href: '/app/team' },
  { icon: BookOpen, label: 'Help & Learn', href: '/app/help' },
]

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  const renderNavItem = (item: { icon: any, label: string, href: string }) => {
    const isActive = pathname === item.href
    return (
      <Link href={item.href} key={item.href}>
        <motion.div
          whileHover={{ x: 4 }}
          className={`
            flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
            ${isActive 
              ? 'bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-400 border border-orange-500/30' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
            }
          `}
        >
          <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-orange-400' : ''}`} />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                {item.label}
              </motion.span>
            )}
          </AnimatePresence>
          {isActive && !isCollapsed && (
            <motion.div
              layoutId="activeIndicator"
              className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-400"
            />
          )}
        </motion.div>
      </Link>
    )
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="fixed left-0 top-0 h-screen bg-[#0a0a0f] border-r border-orange-500/10 z-50 flex flex-col overflow-hidden"
    >
      {/* Logo */}
      <div className="p-4 border-b border-orange-500/10">
        <Link href="/app" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xl font-bold gradient-text-fire whitespace-nowrap"
              >
                NEXUS AI
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {/* Main */}
        <div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 mb-2 text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Main
              </motion.p>
            )}
          </AnimatePresence>
          <div className="space-y-1">
            {mainNavItems.map(renderNavItem)}
          </div>
        </div>

        {/* Create */}
        <div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 mb-2 text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Create
              </motion.p>
            )}
          </AnimatePresence>
          <div className="space-y-1">
            {creationItems.map(renderNavItem)}
          </div>
        </div>

        {/* Distribute */}
        <div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 mb-2 text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Distribute
              </motion.p>
            )}
          </AnimatePresence>
          <div className="space-y-1">
            {socialItems.map(renderNavItem)}
          </div>
        </div>

        {/* Research */}
        <div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 mb-2 text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Research
              </motion.p>
            )}
          </AnimatePresence>
          <div className="space-y-1">
            {researchItems.map(renderNavItem)}
          </div>
        </div>

        {/* Resources */}
        <div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 mb-2 text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Resources
              </motion.p>
            )}
          </AnimatePresence>
          <div className="space-y-1">
            {resourceItems.map(renderNavItem)}
          </div>
        </div>

        {/* Community */}
        <div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-3 mb-2 text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Community
              </motion.p>
            )}
          </AnimatePresence>
          <div className="space-y-1">
            {communityItems.map(renderNavItem)}
          </div>
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-orange-500/10 space-y-2">
        <motion.button
          whileHover={{ x: 4 }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 w-full transition-all duration-200"
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <motion.button
          whileHover={{ x: 4 }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 w-full transition-all duration-200"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mt-2 w-full flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-orange-400 hover:bg-orange-500/10 transition-all duration-200"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </motion.aside>
  )
}