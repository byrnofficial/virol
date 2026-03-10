'use client'

import { motion } from 'framer-motion'
import { Mail, Zap, BookOpen } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { EmailAutomation } from '@/components/email/EmailAutomation'
import { NeonCard } from '@/components/ui/NeonCard'

export default function EmailPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Sidebar />
      
      <div className="ml-[260px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-600/20 flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Email Automation</h1>
            </div>
            <p className="text-gray-400 ml-13">
              Create personalized email campaigns with AI-powered automation.
            </p>
          </motion.div>

          <EmailAutomation />

          {/* Tips Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <NeonCard glowColor="cyan">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold text-white">Best Practices</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Keep subject lines under 50 characters</li>
                <li>• Personalize with first names</li>
                <li>• Include a clear call-to-action</li>
                <li>• Test send times for your audience</li>
                <li>• Segment your email lists</li>
              </ul>
            </NeonCard>

            <NeonCard glowColor="purple">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Features</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Subject line optimization</li>
                <li>• Send time prediction</li>
                <li>• Content personalization</li>
                <li>• A/B test suggestions</li>
                <li>• Engagement prediction</li>
              </ul>
            </NeonCard>
          </div>
        </main>
      </div>
    </div>
  )
}