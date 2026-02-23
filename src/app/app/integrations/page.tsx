'use client'

import { motion } from 'framer-motion'
import { Puzzle, Check, ExternalLink } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function IntegrationsPage() {
  const integrations = [
    { 
      name: 'Twitter / X', 
      description: 'Post and schedule content directly to Twitter',
      connected: true,
      icon: '𝕏'
    },
    { 
      name: 'LinkedIn', 
      description: 'Share professional content on LinkedIn',
      connected: true,
      icon: 'in'
    },
    { 
      name: 'Instagram', 
      description: 'Schedule posts and stories to Instagram',
      connected: false,
      icon: '📷'
    },
    { 
      name: 'YouTube', 
      description: 'Upload and manage YouTube videos',
      connected: false,
      icon: '▶️'
    },
    { 
      name: 'Slack', 
      description: 'Get notifications and updates in Slack',
      connected: true,
      icon: '💬'
    },
    { 
      name: 'Google Analytics', 
      description: 'Track content performance with GA4',
      connected: false,
      icon: '📊'
    },
    { 
      name: 'HubSpot', 
      description: 'Sync contacts and campaigns with HubSpot',
      connected: false,
      icon: '🎯'
    },
    { 
      name: 'Zapier', 
      description: 'Connect with 5000+ apps via Zapier',
      connected: true,
      icon: '⚡'
    },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <div className="ml-[280px] min-h-screen">
        <Header />
        
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-600/20 flex items-center justify-center">
                <Puzzle className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Integrations</h1>
                <p className="text-gray-400">Connect your favorite tools and platforms</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {integrations.map((integration, i) => (
              <NeonCard key={i} glowColor={integration.connected ? 'green' : 'orange'} hoverEffect={true}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-2xl">
                      {integration.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{integration.name}</h3>
                      <p className="text-sm text-gray-500">{integration.description}</p>
                    </div>
                  </div>
                  {integration.connected && (
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-400" />
                    </div>
                  )}
                </div>
                
                <div className="mt-4">
                  <GlowButton 
                    variant={integration.connected ? 'secondary' : 'primary'} 
                    size="sm" 
                    className="w-full"
                  >
                    {integration.connected ? (
                      <>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Manage
                      </>
                    ) : (
                      'Connect'
                    )}
                  </GlowButton>
                </div>
              </NeonCard>
            ))}
          </motion.div>
        </main>
      </div>
    </div>
  )
}