'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  UserPlus, 
  Mail, 
  Shield,
  MoreHorizontal,
  Check,
  X
} from 'lucide-react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Header } from '@/components/dashboard/Header'
import { NeonCard } from '@/components/ui/NeonCard'
import { GlowButton } from '@/components/ui/GlowButton'

interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'pending'
  avatar?: string
}

export default function TeamPage() {
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('editor')

  const teamMembers: TeamMember[] = [
    { id: '1', name: 'You', email: 'owner@example.com', role: 'Owner', status: 'active' },
    { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', role: 'Admin', status: 'active' },
    { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'Editor', status: 'active' },
    { id: '4', name: 'Emma Davis', email: 'emma@example.com', role: 'Viewer', status: 'pending' },
  ]

  const roles = [
    { value: 'owner', label: 'Owner', description: 'Full access to all features and settings' },
    { value: 'admin', label: 'Admin', description: 'Manage team members and settings' },
    { value: 'editor', label: 'Editor', description: 'Create and edit content' },
    { value: 'viewer', label: 'Viewer', description: 'View content only' },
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
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-600/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Team Members</h1>
                  <p className="text-gray-400">Manage your team and permissions</p>
                </div>
              </div>
              <GlowButton onClick={() => setShowInviteModal(true)}>
                <UserPlus className="w-4 h-4 mr-2" />
                Invite Member
              </GlowButton>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            <NeonCard glowColor="blue">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-blue-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">4</p>
                  <p className="text-sm text-gray-500">Total Members</p>
                </div>
              </div>
            </NeonCard>
            <NeonCard glowColor="green">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-green-400">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">3</p>
                  <p className="text-sm text-gray-500">Active Members</p>
                </div>
              </div>
            </NeonCard>
            <NeonCard glowColor="amber">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-amber-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">1</p>
                  <p className="text-sm text-gray-500">Pending Invites</p>
                </div>
              </div>
            </NeonCard>
          </motion.div>

          {/* Team Members List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <NeonCard glowColor="orange">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-orange-400" />
                <h2 className="text-xl font-semibold text-white">Team Members</h2>
              </div>

              <div className="space-y-4">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {member.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-white font-medium">{member.name}</p>
                        <p className="text-sm text-gray-500">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        member.status === 'active' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {member.status === 'active' ? 'Active' : 'Pending'}
                      </span>
                      <span className="text-sm text-gray-400">{member.role}</span>
                      <button className="p-2 text-gray-500 hover:text-white transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </NeonCard>
          </motion.div>

          {/* Invite Modal */}
          {showInviteModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
              onClick={() => setShowInviteModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#12121a] border border-orange-500/30 rounded-2xl p-8 w-full max-w-md"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Invite Team Member</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Email Address</label>
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="colleague@company.com"
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-400 mb-3 block">Role</label>
                    <div className="space-y-2">
                      {roles.map((role) => (
                        <button
                          key={role.value}
                          onClick={() => setInviteRole(role.value)}
                          className={`w-full p-4 rounded-xl text-left border transition-all ${
                            inviteRole === role.value
                              ? 'border-orange-500 bg-orange-500/10'
                              : 'border-gray-800 hover:border-gray-700'
                          }`}
                        >
                          <p className="text-white font-medium">{role.label}</p>
                          <p className="text-sm text-gray-500">{role.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <GlowButton 
                      variant="secondary" 
                      className="flex-1"
                      onClick={() => setShowInviteModal(false)}
                    >
                      Cancel
                    </GlowButton>
                    <GlowButton className="flex-1">
                      Send Invite
                    </GlowButton>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
}