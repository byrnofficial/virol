'use client'

import { motion } from 'framer-motion'
import { Calendar, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

export default function CalendarPage() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const currentDate = new Date()
  
  // Sample events
  const events = [
    { day: 15, title: 'Blog Post: AI Trends', type: 'blog', time: '9:00 AM' },
    { day: 18, title: 'Twitter Thread', type: 'social', time: '2:00 PM' },
    { day: 20, title: 'LinkedIn Article', type: 'social', time: '10:00 AM' },
    { day: 22, title: 'Video Release', type: 'video', time: '12:00 PM' },
    { day: 25, title: 'Newsletter', type: 'email', time: '9:00 AM' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <div className="ml-[280px] min-h-screen">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-600/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Content Calendar</h1>
                  <p className="text-gray-400">Schedule and manage your content</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-[#12121a] rounded-xl p-1">
                  <button className="p-2 text-gray-400 hover:text-white transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="px-4 text-white font-medium">February 2026</span>
                  <button className="p-2 text-gray-400 hover:text-white transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
                <GlowButton>
                  <Plus className="w-4 h-4 mr-2" />
                  New Event
                </GlowButton>
              </div>
            </div>
          </motion.div>

          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <NeonCard glowColor="orange">
              {/* Days Header */}
              <div className="grid grid-cols-7 gap-4 mb-4">
                {days.map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 35 }).map((_, i) => {
                  const dayNum = i - 5 + 1 // Offset for Feb 2026 starting on Sunday
                  const dayEvents = events.filter(e => e.day === dayNum)
                  const isCurrentDay = dayNum === currentDate.getDate()
                  const isValidDay = dayNum > 0 && dayNum <= 28

                  return (
                    <div
                      key={i}
                      className={`min-h-[120px] p-2 rounded-xl border ${
                        isValidDay 
                          ? 'border-gray-800 bg-[#0a0a0a]' 
                          : 'border-transparent'
                      } ${isCurrentDay ? 'border-orange-500/50 bg-orange-500/5' : ''}`}
                    >
                      {isValidDay && (
                        <>
                          <span className={`text-sm font-medium ${
                            isCurrentDay ? 'text-orange-400' : 'text-gray-500'
                          }`}>
                            {dayNum}
                          </span>
                          <div className="mt-2 space-y-1">
                            {dayEvents.map((event, ei) => (
                              <div
                                key={ei}
                                className={`text-xs px-2 py-1 rounded-lg truncate ${
                                  event.type === 'blog' ? 'bg-blue-500/20 text-blue-400' :
                                  event.type === 'social' ? 'bg-purple-500/20 text-purple-400' :
                                  event.type === 'video' ? 'bg-red-500/20 text-red-400' :
                                  'bg-green-500/20 text-green-400'
                                }`}
                              >
                                {event.title}
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </NeonCard>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Upcoming Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.slice(0, 3).map((event, i) => (
                <NeonCard key={i} glowColor="blue" hoverEffect={true}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        event.type === 'blog' ? 'bg-blue-500/20 text-blue-400' :
                        event.type === 'social' ? 'bg-purple-500/20 text-purple-400' :
                        event.type === 'video' ? 'bg-red-500/20 text-red-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {event.type.toUpperCase()}
                      </span>
                      <h3 className="text-white font-medium mt-2">{event.title}</h3>
                      <p className="text-sm text-gray-500">Feb {event.day} • {event.time}</p>
                    </div>
                  </div>
                </NeonCard>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}