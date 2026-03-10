'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Link as LinkIcon, 
  CheckCircle2, 
  X, 
  Youtube,
  Instagram,
  Twitter,
  AlertCircle,
  ArrowLeft,
  ExternalLink
} from 'lucide-react'
import Link from 'next/link'

interface ConnectedAccount {
  id: string
  platform: 'youtube' | 'instagram' | 'x'
  name: string
  handle: string
  connected: boolean
  lastSync?: string
}

const platforms = [
  {
    id: 'youtube',
    name: 'YouTube',
    icon: Youtube,
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    description: 'Upload Shorts directly to your channel',
    scopes: ['youtube.upload', 'youtube.readonly']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: Instagram,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/20',
    description: 'Post Reels to your Instagram account',
    scopes: ['instagram_basic', 'instagram_content_publish']
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    icon: Twitter,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    description: 'Share your content on X',
    scopes: ['tweet.read', 'tweet.write', 'users.read']
  }
]

export default function ConnectedAccountsPage() {
  const [accounts, setAccounts] = useState<ConnectedAccount[]>([])
  const [isConnecting, setIsConnecting] = useState<string | null>(null)

  const handleConnect = async (platformId: string) => {
    setIsConnecting(platformId)
    
    // Redirect to OAuth flow
    const oauthUrls: Record<string, string> = {
      youtube: `/api/auth/youtube`,
      instagram: `/api/auth/instagram`,
      x: `/api/auth/x`
    }
    
    // In production, redirect to OAuth
    // window.location.href = oauthUrls[platformId]
    
    // Simulate for now
    setTimeout(() => {
      setAccounts(prev => [...prev, {
        id: Date.now().toString(),
        platform: platformId as any,
        name: `${platformId.charAt(0).toUpperCase() + platformId.slice(1)} Account`,
        handle: `@user_${platformId}`,
        connected: true,
        lastSync: new Date().toISOString()
      }])
      setIsConnecting(null)
    }, 1500)
  }

  const handleDisconnect = (accountId: string) => {
    setAccounts(prev => prev.filter(a => a.id !== accountId))
  }

  const getPlatformInfo = (platformId: string) => {
    return platforms.find(p => p.id === platformId) || platforms[0]
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/app" className="text-gray-500 hover:text-white text-sm mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Connected Accounts</h1>
          <p className="text-gray-400">Link your social media accounts to publish directly from VIROL</p>
        </div>

        {/* Info Card */}
        <div className="mb-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-blue-400 font-medium mb-1">Why connect accounts?</p>
            <p className="text-gray-400 text-sm">
              Connecting your accounts allows VIROL to automatically publish your short videos, 
              track analytics, and optimize your content strategy across platforms.
            </p>
          </div>
        </div>

        {/* Connected Accounts */}
        {accounts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Connected Accounts</h2>
            <div className="space-y-3">
              {accounts.map(account => {
                const platform = getPlatformInfo(account.platform)
                const Icon = platform.icon
                return (
                  <motion.div
                    key={account.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center justify-between p-4 ${platform.bgColor} border ${platform.borderColor} rounded-xl`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${platform.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${platform.color}`} />
                      </div>
                      <div>
                        <p className="text-white font-medium">{account.name}</p>
                        <p className={`text-sm ${platform.color}`}>{account.handle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-green-400 text-sm">
                        <CheckCircle2 className="w-4 h-4" />
                        Connected
                      </span>
                      <button
                        onClick={() => handleDisconnect(account.id)}
                        className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}

        {/* Available Platforms */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Available Platforms</h2>
          <div className="space-y-3">
            {platforms.filter(p => !accounts.find(a => a.platform === p.id)).map(platform => {
              const Icon = platform.icon
              return (
                <div
                  key={platform.id}
                  className="flex items-center justify-between p-4 bg-[#12121a] border border-gray-800 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${platform.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${platform.color}`} />
                    </div>
                    <div>
                      <p className="text-white font-medium">{platform.name}</p>
                      <p className="text-gray-500 text-sm">{platform.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleConnect(platform.id)}
                    disabled={isConnecting === platform.id}
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    {isConnecting === platform.id ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Connecting...</>
                    ) : (
                      <><LinkIcon className="w-4 h-4" /> Connect</>
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* OAuth Documentation */}
        <div className="mt-10 pt-8 border-t border-gray-800">
          <h2 className="text-lg font-semibold text-white mb-4">Required API Permissions</h2>
          <div className="space-y-4 text-sm">
            <div className="p-4 bg-[#12121a] border border-gray-800 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Youtube className="w-5 h-5 text-red-500" />
                <span className="text-white font-medium">YouTube Data API v3</span>
              </div>
              <p className="text-gray-400 mb-2">Required scopes:</p>
              <ul className="text-gray-500 space-y-1 ml-5 list-disc">
                <li>youtube.upload - Upload videos to your channel</li>
                <li>youtube.readonly - Read channel data and analytics</li>
              </ul>
            </div>

            <div className="p-4 bg-[#12121a] border border-gray-800 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Instagram className="w-5 h-5 text-pink-500" />
                <span className="text-white font-medium">Instagram Graph API</span>
              </div>
              <p className="text-gray-400 mb-2">Required scopes:</p>
              <ul className="text-gray-500 space-y-1 ml-5 list-disc">
                <li>instagram_basic - Read profile info</li>
                <li>instagram_content_publish - Publish Reels</li>
              </ul>
            </div>

            <div className="p-4 bg-[#12121a] border border-gray-800 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Twitter className="w-5 h-5 text-blue-400" />
                <span className="text-white font-medium">X API v2</span>
              </div>
              <p className="text-gray-400 mb-2">Required scopes:</p>
              <ul className="text-gray-500 space-y-1 ml-5 list-disc">
                <li>tweet.read - Read tweets</li>
                <li>tweet.write - Post tweets</li>
                <li>users.read - Read user profile</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
