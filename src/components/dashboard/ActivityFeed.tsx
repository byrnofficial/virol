'use client'

import { motion } from 'framer-motion'
import { 
  Video, 
  FileText, 
  Twitter, 
  Mail, 
  Target,
  CheckCircle2,
  Clock,
  Loader2
} from 'lucide-react'

const activities = [
  {
    id: 1,
    type: 'video',
    title: 'Video clip generated',
    description: 'Extracted 5 viral moments from "Product Launch 2024"',
    status: 'completed',
    time: '2 min ago',
    icon: Video,
  },
  {
    id: 2,
    type: 'content',
    title: 'Blog post created',
    description: 'AI generated 1,500 word article on marketing trends',
    status: 'completed',
    time: '15 min ago',
    icon: FileText,
  },
  {
    id: 3,
    type: 'social',
    title: 'X post scheduled',
    description: 'Thread about AI automation queued for 3:00 PM',
    status: 'pending',
    time: '32 min ago',
    icon: Twitter,
  },
  {
    id: 4,
    type: 'email',
    title: 'Email campaign sent',
    description: 'Newsletter to 2,450 subscribers - 42% open rate',
    status: 'completed',
    time: '1 hour ago',
    icon: Mail,
  },
  {
    id: 5,
    type: 'ad',
    title: 'Ad optimization running',
    description: 'A/B testing 3 variants for Meta campaign',
    status: 'processing',
    time: '2 hours ago',
    icon: Target,
  },
]

const statusIcons = {
  completed: CheckCircle2,
  pending: Clock,
  processing: Loader2,
}

const statusColors = {
  completed: 'text-green-400 bg-green-400/10',
  pending: 'text-yellow-400 bg-yellow-400/10',
  processing: 'text-cyan-400 bg-cyan-400/10',
}

export function ActivityFeed() {
  return (
    <div className="bg-[#12121a]/80 backdrop-blur-xl rounded-xl border border-cyan-500/10 overflow-hidden">
      <div className="p-4 border-b border-cyan-500/10">
        <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
      </div>
      
      <div className="divide-y divide-cyan-500/10">
        {activities.map((activity, index) => {
          const StatusIcon = statusIcons[activity.status as keyof typeof statusIcons]
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
                  <activity.icon className="w-5 h-5 text-cyan-400" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-white truncate">
                      {activity.title}
                    </h4>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{activity.description}</p>
                  
                  <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${statusColors[activity.status as keyof typeof statusColors]}`}>
                    <StatusIcon className={`w-3 h-3 ${activity.status === 'processing' ? 'animate-spin' : ''}`} />
                    <span className="capitalize">{activity.status}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
      
      <div className="p-4 border-t border-cyan-500/10">
        <button className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
          View all activity →
        </button>
      </div>
    </div>
  )
}