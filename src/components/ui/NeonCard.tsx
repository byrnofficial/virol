'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface NeonCardProps {
  children: ReactNode
  className?: string
  glowColor?: 'cyan' | 'purple' | 'pink' | 'blue' | 'green' | 'red' | 'orange' | 'amber'
  hoverEffect?: boolean
}

export function NeonCard({
  children,
  className = '',
  glowColor = 'cyan',
  hoverEffect = true,
}: NeonCardProps) {
  const glowColors = {
    cyan: 'hover:shadow-[0_0_30px_rgba(0,245,255,0.3)] hover:border-cyan-500/50',
    purple: 'hover:shadow-[0_0_30px_rgba(184,41,221,0.3)] hover:border-purple-500/50',
    pink: 'hover:shadow-[0_0_30px_rgba(255,0,255,0.3)] hover:border-pink-500/50',
    blue: 'hover:shadow-[0_0_30px_rgba(0,102,255,0.3)] hover:border-blue-500/50',
    green: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.3)] hover:border-green-500/50',
    red: 'hover:shadow-[0_0_30px_rgba(255,0,0,0.3)] hover:border-red-500/50',
    orange: 'hover:shadow-[0_0_30px_rgba(255,165,0,0.3)] hover:border-orange-500/50',
    amber: 'hover:shadow-[0_0_30px_rgba(251,191,36,0.3)] hover:border-amber-500/50',
  }

  const borderColors = {
    cyan: 'border-cyan-500/20',
    purple: 'border-purple-500/20',
    pink: 'border-pink-500/20',
    blue: 'border-blue-500/20',
    green: 'border-green-500/20',
    red: 'border-red-500/20',
    orange: 'border-orange-500/20',
    amber: 'border-amber-500/20',
  }

  return (
    <motion.div
      className={`
        relative bg-[#12121a]/80 backdrop-blur-xl 
        border ${borderColors[glowColor]} 
        rounded-2xl p-6 
        transition-all duration-500
        ${hoverEffect ? glowColors[glowColor] : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-${glowColor}-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
      {children}
    </motion.div>
  )
}