'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

// To add real logos:
// 1. Add logo images to /public/logos/ folder (e.g., /public/logos/openai.png)
// 2. Update the src path below from placeholder to /logos/[filename].png
// Recommended logo size: 120x40px, transparent background (PNG/SVG)

const logos = [
  { name: 'OpenAI', src: null },
  { name: 'Stripe', src: null },
  { name: 'Notion', src: null },
  { name: 'Figma', src: null },
  { name: 'Vercel', src: null },
  { name: 'Supabase', src: null },
  { name: 'Linear', src: null },
  { name: 'Discord', src: null },
  { name: 'Slack', src: null },
  { name: 'GitHub', src: null },
  { name: 'Shopify', src: null },
  { name: 'HubSpot', src: null },
]

export function LogoMarquee() {
  return (
    <div className="w-full overflow-hidden py-12 bg-[#0a0a0a]/50">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-center text-gray-500 text-sm uppercase tracking-wider">
          Trusted by teams at leading companies
        </p>
      </div>
      
      <div className="relative">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
        
        {/* First Marquee */}
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          className="flex gap-16 whitespace-nowrap"
        >
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-colors min-w-[140px] h-16"
            >
              {logo.src ? (
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={100}
                  height={32}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                />
              ) : (
                <span className="text-white/50 font-semibold text-lg tracking-wide">
                  {logo.name}
                </span>
              )}
            </div>
          ))}
        </motion.div>

        {/* Second Marquee (Reverse) */}
        <motion.div
          animate={{ x: [-1920, 0] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 35,
              ease: "linear",
            },
          }}
          className="flex gap-16 whitespace-nowrap mt-6"
        >
          {[...logos.reverse(), ...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-colors min-w-[140px] h-16"
            >
              {logo.src ? (
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={100}
                  height={32}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                />
              ) : (
                <span className="text-white/50 font-semibold text-lg tracking-wide">
                  {logo.name}
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}