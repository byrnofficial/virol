'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Video, 
  Sparkles,
  ImageIcon,
  Type,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Zap,
  Plus,
  Wand2
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Beta badge component
function BetaBadge() {
  return (
    <span className="px-1.5 py-0.5 text-[10px] font-medium bg-orange-500/20 text-orange-400 rounded-full border border-orange-500/30">
      BETA
    </span>
  )
}

// Main navigation - Focused on YouTube Shorts
const mainNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/app', beta: false },
  { icon: Plus, label: 'Create Short', href: '/app/shorts/create', beta: false, highlight: true },
  { icon: Video, label: 'My Shorts', href: '/app/shorts', beta: false },
]

// AI Tools
const aiToolsItems = [
  { icon: Wand2, label: 'AI Video Gen', href: '/app/shorts/generate', beta: true },
  { icon: ImageIcon, label: 'Thumbnail Maker', href: '/app/shorts/thumbnail', beta: true },
  { icon: Type, label: 'Title & SEO', href: '/app/shorts/seo', beta: true },
  { icon: Sparkles, label: 'Script Writer', href: '/app/shorts/script', beta: true },
]

// Settings & Other
const bottomItems = [
  { icon: Zap, label: 'Credits', href: '/app/credits', beta: false },
  { icon: Settings, label: 'Settings', href: '/app/preferences', beta: false },
]

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  const renderNavItem = (item: { 
    icon: any, 
    label: string, 
    href: string, 
    beta?: boolean,
    highlight?: boolean 
  }) => {
    const isActive = pathname === item.href
    return (
      <Link href={item.href} key={item.href}>
        <motion.div
          whileHover={{ x: 2 }}
          className={`
            flex items-center gap-2 px-3 py-2.5 rounded-lg transition-all duration-200 mb-1
            ${item.highlight 
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25' 
              : isActive 
                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }
          `}
        >
          <item.icon className={`w-4 h-4 ${item.highlight ? 'text-white' : ''}`} />
          {!isCollapsed && (
            <>
              <span className="text-sm font-medium flex-1">{item.label}</span>
              {item.beta && <BetaBadge />}
            </>
          )}
        </motion.div>
      </Link>
    )
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 60 : 220 }}
      className="h-screen bg-[#0a0a0a] border-r border-gray-800 flex flex-col sticky top-0 z-40"
    >
      {/* Logo */}
      <div className="p-3 border-b border-gray-800 flex items-center justify-between">
        {!isCollapsed && (
          <Link href="/app" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <Video className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-white">VIROL</span>
              <span className="block text-[10px] text-orange-400">Shorts Studio</span>
            </div>
          </Link>
        )}
        {isCollapsed && (
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mx-auto">
            <Video className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto py-3 px-2">
        {/* Create Button */}
        <div className="mb-4">
          {renderNavItem(mainNavItems[1])}
        </div>

        {/* Main Nav */}
        <div className="mb-6">
          {!isCollapsed && (
            <p className="px-3 text-xs font-medium text-gray-600 uppercase tracking-wider mb-2">
              Main
            </p>
          )}
          {mainNavItems.filter((_, i) => i !== 1).map(renderNavItem)}
        </div>

        {/* AI Tools */}
        <div className="mb-6">
          {!isCollapsed && (
            <p className="px-3 text-xs font-medium text-gray-600 uppercase tracking-wider mb-2">
              AI Tools
            </p>
          )}
          {aiToolsItems.map(renderNavItem)}
        </div>

        {/* Bottom Items */}
        <div>
          {!isCollapsed && (
            <p className="px-3 text-xs font-medium text-gray-600 uppercase tracking-wider mb-2">
              Account
            </p>
          )}
          {bottomItems.map(renderNavItem)}
        </div>
      </div>

      {/* Collapse Button & Logout */}
      <div className="p-2 border-t border-gray-800">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-colors mb-1"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
        
        <Link href="/">
          <motion.div
            whileHover={{ x: 2 }}
            className="flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            {!isCollapsed && <span className="text-sm">Logout</span>}
          </motion.div>
        </Link>
      </div>
    </motion.aside>
  )
}
