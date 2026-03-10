'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sliders, Bell, Globe, Shield, Moon, Sun } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function PreferencesPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true,
    marketing: false,
  })

  const [settings, setSettings] = useState({
    theme: 'dark',
    language: 'en',
    timezone: 'UTC+8',
  })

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
                <Sliders className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Preferences</h1>
                <p className="text-gray-400">Customize your experience</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Notifications */}
            <NeonCard glowColor="blue">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-6 h-6 text-blue-400" />
                <h2 className="text-xl font-semibold text-white">Notifications</h2>
              </div>

              <div className="space-y-4">
                {[
                  { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                  { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
                  { key: 'weekly', label: 'Weekly Summary', desc: 'Weekly digest of activity' },
                  { key: 'marketing', label: 'Marketing Emails', desc: 'Product updates and offers' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 bg-[#0a0a0a] rounded-xl">
                    <div>
                      <p className="text-white font-medium">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof notifications] }))}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        notifications[item.key as keyof typeof notifications] ? 'bg-blue-500' : 'bg-gray-700'
                      }`}
                    >
                      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                        notifications[item.key as keyof typeof notifications] ? 'left-7' : 'left-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </NeonCard>

            {/* Appearance & Language */}
            <NeonCard glowColor="purple">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-6 h-6 text-purple-400" />
                <h2 className="text-xl font-semibold text-white">Appearance & Language</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Theme</label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setSettings(prev => ({ ...prev, theme: 'dark' }))}
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
                        settings.theme === 'dark' 
                          ? 'border-purple-500 bg-purple-500/10 text-white' 
                          : 'border-gray-800 text-gray-400'
                      }`}
                    >
                      <Moon className="w-4 h-4" />
                      Dark
                    </button>
                    <button
                      onClick={() => setSettings(prev => ({ ...prev, theme: 'light' }))}
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
                        settings.theme === 'light' 
                          ? 'border-purple-500 bg-purple-500/10 text-white' 
                          : 'border-gray-800 text-gray-400'
                      }`}
                    >
                      <Sun className="w-4 h-4" />
                      Light
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Language</label>
                  <select 
                    value={settings.language}
                    onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white focus:border-purple-500 focus:outline-none"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="zh">Chinese</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Timezone</label>
                  <select 
                    value={settings.timezone}
                    onChange={(e) => setSettings(prev => ({ ...prev, timezone: e.target.value }))}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white focus:border-purple-500 focus:outline-none"
                  >
                    <option value="UTC-8">Pacific Time (UTC-8)</option>
                    <option value="UTC-5">Eastern Time (UTC-5)</option>
                    <option value="UTC+0">London (UTC+0)</option>
                    <option value="UTC+1">Central Europe (UTC+1)</option>
                    <option value="UTC+8">Asia/Hong Kong (UTC+8)</option>
                  </select>
                </div>
              </div>
            </NeonCard>

            {/* Privacy & Security */}
            <NeonCard glowColor="green">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-green-400" />
                <h2 className="text-xl font-semibold text-white">Privacy & Security</h2>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-[#0a0a0a] rounded-xl">
                  <p className="text-white font-medium mb-1">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500 mb-3">Add an extra layer of security</p>
                  <GlowButton variant="secondary" size="sm">Enable 2FA</GlowButton>
                </div>

                <div className="p-4 bg-[#0a0a0a] rounded-xl">
                  <p className="text-white font-medium mb-1">Change Password</p>
                  <p className="text-sm text-gray-500 mb-3">Last changed 30 days ago</p>
                  <GlowButton variant="secondary" size="sm">Update Password</GlowButton>
                </div>
              </div>
            </NeonCard>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex justify-end"
          >
            <GlowButton>Save Changes</GlowButton>
          </motion.div>
        </main>
      </div>
    </div>
  )
}