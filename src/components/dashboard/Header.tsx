'use client'

import { motion } from 'framer-motion'
import { Bell, Search, User, CreditCard } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [notifications] = useState(3)
  const [credits] = useState(1250)

  return (
    <header className="h-16 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-cyan-500/10 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search projects, templates, or AI tools..."
            className="w-full bg-[#12121a] border border-cyan-500/20 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Credits */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-cyan-500/10 to-purple-600/10 rounded-lg border border-cyan-500/20"
        >
          <CreditCard className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium text-cyan-400">{credits.toLocaleString()} credits</span>
        </motion.div>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 text-gray-400 hover:text-white transition-colors"
        >
          <Bell className="w-5 h-5" />
          {notifications > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-medium">
              {notifications}
            </span>
          )}
        </motion.button>

        {/* User Profile */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3 pl-3 border-l border-cyan-500/20"
        >
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">Alex Chen</p>
            <p className="text-xs text-gray-500">Pro Plan</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </motion.button>
      </div>
    </header>
  )
}