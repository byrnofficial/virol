'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  CreditCard, 
  Zap, 
  ArrowLeft,
  Loader2,
  CheckCircle2,
  Sparkles,
  Crown,
  Building2
} from 'lucide-react'
import Link from 'next/link'
import { useCredits } from '@/hooks/useCredits'

// Credit top-up packages (one-time purchases)
const creditPackages = [
  { id: 'credits_100', amount: 100, price: 5, label: '100 Credits' },
  { id: 'credits_300', amount: 300, price: 12, label: '300 Credits', popular: true },
  { id: 'credits_1000', amount: 1000, price: 35, label: '1000 Credits' },
]

// Monthly subscriptions (Blaze.ai style)
const subscriptions = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    yearlyPrice: 24,
    credits: 1000,
    description: 'Perfect for creators getting started',
    features: [
      '1,000 credits / month',
      'All AI tools included',
      'Standard generation speed',
      'Email support'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 79,
    yearlyPrice: 66,
    credits: 3000,
    description: 'For serious content creators',
    features: [
      '3,000 credits / month',
      'All AI tools included',
      'Faster generation speed',
      'Priority support',
      'Analytics dashboard'
    ],
    popular: true
  },
  {
    id: 'agency',
    name: 'Agency',
    price: 199,
    yearlyPrice: 166,
    credits: 10000,
    description: 'For teams and agencies',
    features: [
      '10,000 credits / month',
      'All AI tools included',
      'Fastest generation speed',
      'Team collaboration (5 seats)',
      'API access',
      'White-label exports',
      'Dedicated account manager'
    ]
  }
]

export default function SettingsPage({ searchParams }: { searchParams: { tab?: string } }) {
  const [activeTab, setActiveTab] = useState(searchParams?.tab || 'account')
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')
  const [isPurchasing, setIsPurchasing] = useState<string | null>(null)
  const { credits, monthlyCredits, isLoading, refreshCredits } = useCredits()
  const totalCredits = credits + monthlyCredits

  const handlePurchase = async (packageId: string, isSubscription: boolean) => {
    setIsPurchasing(packageId)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          priceId: `price_${packageId}`,
          mode: isSubscription ? 'subscription' : 'payment'
        })
      })

      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error(data.error || 'Failed to create checkout')
      }
    } catch (error) {
      console.error('Purchase error:', error)
      setIsPurchasing(null)
    }
  }

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'billing', label: 'Billing & Credits', icon: CreditCard },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/app" className="text-gray-500 hover:text-white text-sm mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-gray-400">Manage your account and billing</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                      activeTab === tab.id
                        ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">Profile Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Email</label>
                      <input
                        type="email"
                        disabled
                        className="w-full p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-gray-500 cursor-not-allowed"
                        value="user@example.com"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="space-y-10">
                {/* Credit Balance Card */}
                <div className="bg-gradient-to-br from-orange-500/10 via-amber-500/10 to-orange-500/10 border border-orange-500/20 rounded-2xl p-8">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-medium text-white mb-1">Available Credits</h2>
                      <p className="text-gray-400 text-sm">Credits are used for all AI generations</p>
                    </div>
                    <div className="text-right">
                      <p className="text-5xl font-bold text-white">{isLoading ? '...' : totalCredits.toLocaleString()}</p>
                      <p className="text-orange-400 text-sm mt-1">credits remaining</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-orange-500/20 flex flex-wrap gap-8 text-sm">
                    <div>
                      <span className="text-gray-400">Monthly Credits:</span>
                      <span className="text-white ml-2 font-medium">{isLoading ? '...' : monthlyCredits.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Top-up Credits:</span>
                      <span className="text-white ml-2 font-medium">{isLoading ? '...' : credits.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Subscription Plans - Blaze.ai Style */}
                <div>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-3">Choose Your Plan</h3>
                    <p className="text-gray-400">Monthly credits refresh every billing cycle</p>
                    
                    {/* Billing Toggle */}
                    <div className="inline-flex items-center gap-2 p-1 bg-gray-800 rounded-xl mt-6">
                      <button
                        onClick={() => setBillingCycle('monthly')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          billingCycle === 'monthly'
                            ? 'bg-orange-500 text-white'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Monthly
                      </button>
                      <button
                        onClick={() => setBillingCycle('yearly')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                          billingCycle === 'yearly'
                            ? 'bg-orange-500 text-white'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Yearly
                        <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                          Save 20%
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    {subscriptions.map((sub) => (
                      <motion.div
                        key={sub.id}
                        whileHover={{ y: -4 }}
                        className={`relative bg-[#12121a] border rounded-2xl p-6 flex flex-col ${
                          sub.popular 
                            ? 'border-orange-500 shadow-lg shadow-orange-500/10' 
                            : 'border-gray-800'
                        }`}
                      >
                        {sub.popular && (
                          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                            <span className="px-4 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-medium rounded-full flex items-center gap-1">
                              <Crown className="w-4 h-4" />
                              Most Popular
                            </span>
                          </div>
                        )}

                        <div className="mb-6">
                          <div className="flex items-center gap-2 mb-2">
                            {sub.id === 'starter' && <Sparkles className="w-5 h-5 text-orange-400" />}
                            {sub.id === 'professional' && <Crown className="w-5 h-5 text-orange-400" />}
                            {sub.id === 'agency' && <Building2 className="w-5 h-5 text-orange-400" />}
                            <h4 className="text-xl font-bold text-white">{sub.name}</h4>
                          </div>
                          <p className="text-gray-400 text-sm">{sub.description}</p>
                        </div>

                        <div className="mb-6">
                          <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-bold text-white">
                              ${billingCycle === 'monthly' ? sub.price : sub.yearlyPrice}
                            </span>
                            <span className="text-gray-400">/month</span>
                          </div>
                          {billingCycle === 'yearly' && (
                            <p className="text-green-400 text-sm mt-1">
                              Save ${(sub.price - sub.yearlyPrice) * 12}/year
                            </p>
                          )}
                          <div className="mt-4 p-3 bg-orange-500/10 rounded-lg">
                            <p className="text-orange-400 font-medium">{sub.credits.toLocaleString()} credits/month</p>
                          </div>
                        </div>

                        <ul className="space-y-3 mb-8 flex-1">
                          {sub.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                              <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <button
                          onClick={() => handlePurchase(sub.id, true)}
                          disabled={isPurchasing === sub.id}
                          className={`w-full py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                            sub.popular
                              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/25'
                              : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'
                          }`}
                        >
                          {isPurchasing === sub.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            'Get Started'
                          )}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Credit Top-ups */}
                <div className="pt-10 border-t border-gray-800">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">Need More Credits?</h3>
                    <p className="text-gray-400">Purchase one-time credit packs that never expire</p>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                    {creditPackages.map((pkg) => (
                      <motion.div
                        key={pkg.id}
                        whileHover={{ scale: 1.02 }}
                        className={`bg-[#12121a] border rounded-2xl p-5 text-center ${
                          pkg.popular ? 'border-orange-500' : 'border-gray-800'
                        }`}
                      >
                        {pkg.popular && (
                          <span className="inline-block px-3 py-1 bg-orange-500/20 text-orange-400 text-xs font-medium rounded-full mb-3">
                            Best Value
                          </span>
                        )}
                        <p className="text-3xl font-bold text-white mb-1">{pkg.amount.toLocaleString()}</p>
                        <p className="text-gray-400 text-sm mb-4">credits</p>
                        <p className="text-2xl font-semibold text-orange-400 mb-4">${pkg.price}</p>
                        <p className="text-gray-500 text-xs mb-4">One-time purchase</p>
                        <button
                          onClick={() => handlePurchase(pkg.id, false)}
                          disabled={isPurchasing === pkg.id}
                          className="w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                        >
                          {isPurchasing === pkg.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            'Buy Credits'
                          )}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* FAQ */}
                <div className="pt-10 border-t border-gray-800">
                  <h3 className="text-lg font-bold text-white mb-4">Frequently Asked Questions</h3>
                  <div className="space-y-4">
                    <div className="bg-[#12121a] border border-gray-800 rounded-xl p-4">
                      <p className="text-white font-medium mb-2">What happens when I run out of credits?</p>
                      <p className="text-gray-400 text-sm">You can purchase additional credits anytime. Monthly credits refresh at the start of each billing cycle.</p>
                    </div>
                    <div className="bg-[#12121a] border border-gray-800 rounded-xl p-4">
                      <p className="text-white font-medium mb-2">Do purchased credits expire?</p>
                      <p className="text-gray-400 text-sm">No, purchased credits never expire. Only monthly subscription credits refresh each cycle.</p>
                    </div>
                    <div className="bg-[#12121a] border border-gray-800 rounded-xl p-4">
                      <p className="text-white font-medium mb-2">Can I upgrade or downgrade my plan?</p>
                      <p className="text-gray-400 text-sm">Yes, you can change your plan at any time. Changes take effect on your next billing cycle.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
