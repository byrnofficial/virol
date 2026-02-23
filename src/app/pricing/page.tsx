'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles, Zap, Rocket, Crown, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    description: 'For creators getting started',
    monthlyPrice: 49,
    yearlyPrice: 39,
    credits: 500,
    features: [
      '500 AI credits/month',
      '10 video exports',
      'Basic AI content generation',
      'Social media scheduler (3 accounts)',
      'Email support',
      'Analytics dashboard'
    ],
    icon: Sparkles,
    popular: false,
    color: 'from-gray-600 to-gray-700'
  },
  {
    name: 'Growth',
    description: 'For serious marketers',
    monthlyPrice: 99,
    yearlyPrice: 79,
    credits: 1500,
    features: [
      '1,500 AI credits/month',
      'Unlimited video exports',
      'Advanced AI content generation',
      'Social media scheduler (10 accounts)',
      'SEO optimizer access',
      'Priority support',
      'Team collaboration (3 members)',
      'API access'
    ],
    icon: Zap,
    popular: true,
    color: 'from-orange-500 to-amber-500'
  },
  {
    name: 'Scale',
    description: 'For agencies & teams',
    monthlyPrice: 199,
    yearlyPrice: 159,
    credits: 5000,
    features: [
      '5,000 AI credits/month',
      'Unlimited everything',
      'Premium AI models (GPT-4, Claude)',
      'Unlimited social accounts',
      'Advanced analytics & AI insights',
      'White-label exports',
      'Team collaboration (10 members)',
      'Dedicated account manager',
      'Custom AI training'
    ],
    icon: Rocket,
    popular: false,
    color: 'from-purple-600 to-indigo-600'
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions',
    monthlyPrice: null,
    yearlyPrice: null,
    credits: null,
    features: [
      'Unlimited credits',
      'Custom AI model training',
      'SLA guarantee',
      'SSO & advanced security',
      'Dedicated infrastructure',
      'Custom integrations',
      '24/7 phone support',
      'Success manager'
    ],
    icon: Crown,
    popular: false,
    color: 'from-amber-500 to-yellow-500'
  }
]

const creditCosts = [
  { feature: 'AI Content Generation', cost: '10 credits' },
  { feature: 'Video Clip Generation', cost: '50 credits' },
  { feature: 'B-Roll Generation', cost: '75 credits' },
  { feature: 'Social Media Post', cost: '2 credits' },
  { feature: 'SEO Analysis', cost: '5 credits' },
  { feature: 'Email Campaign', cost: '15 credits' },
  { feature: 'Market Research Query', cost: '20 credits' },
  { feature: 'Visual Design Generation', cost: '25 credits' }
]

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="text-xl font-bold text-white">VIROL</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/#features" className="text-gray-400 hover:text-white transition-colors">Features</Link>
              <Link href="/pricing" className="text-orange-400">Pricing</Link>
              <Link href="/login" className="text-gray-400 hover:text-white transition-colors">Login</Link>
              <Link 
                href="/#waitlist"
                className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-amber-600 transition-all"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-400 text-sm mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Simple, transparent pricing
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Pay for what you use.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">
              Scale as you grow.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 mb-8"
          >
            Credit-based pricing. No hidden fees. Cancel anytime.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-4 p-2 bg-[#12121a] rounded-2xl border border-gray-800"
          >
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-xl font-medium transition-all ${
                !isYearly ? 'bg-orange-500 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
                isYearly ? 'bg-orange-500 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                Save 20%
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`relative bg-[#12121a] border rounded-2xl p-6 ${
                  plan.popular 
                    ? 'border-orange-500 shadow-xl shadow-orange-500/10' 
                    : 'border-gray-800'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-medium rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}>
                  <plan.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>

                <div className="mb-6">
                  {plan.monthlyPrice ? (
                    <>
                      <span className="text-4xl font-bold text-white">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-gray-400">/mo</span>
                      {isYearly && (
                        <p className="text-sm text-green-400 mt-1">
                          ${plan.yearlyPrice! * 12}/year
                        </p>
                      )}
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-white">Custom</span>
                  )}
                </div>

                {plan.credits && (
                  <div className="mb-6 p-3 bg-[#0a0a0a] rounded-lg border border-gray-800">
                    <p className="text-sm text-gray-400">Includes</p>
                    <p className="text-lg font-semibold text-orange-400">
                      {plan.credits.toLocaleString()} credits/mo
                    </p>
                  </div>
                )}

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <Check className="w-5 h-5 text-orange-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600'
                      : 'bg-gray-800 text-white hover:bg-gray-700'
                  }`}
                >
                  {plan.monthlyPrice ? 'Get Started' : 'Contact Sales'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credit Costs */}
      <section className="py-24 bg-[#12121a]/50 border-y border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Credit Usage Guide</h2>
            <p className="text-gray-400">Know exactly what each feature costs</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {creditCosts.map((item, index) => (
              <motion.div
                key={item.feature}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl text-center"
              >
                <p className="text-orange-400 font-bold mb-1">{item.cost}</p>
                <p className="text-gray-400 text-sm">{item.feature}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 rounded-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Need more credits?</h3>
                <p className="text-gray-400">Purchase additional credits anytime. Roll over unused credits for up to 3 months.</p>
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-600 transition-all whitespace-nowrap">
                Buy Credits
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {[
              {
                q: 'What happens if I run out of credits?',
                a: 'You can purchase additional credits anytime or upgrade to a higher plan. Credits roll over for up to 3 months.'
              },
              {
                q: 'Can I change plans anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately with prorated billing.'
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes, all new accounts get 100 free credits to try out the platform. No credit card required.'
              },
              {
                q: 'Do credits expire?',
                a: 'Monthly credits refresh each billing cycle and unused credits roll over for 3 months. Purchased credits never expire.'
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and wire transfers for enterprise plans.'
              }
            ].map((faq, index) => (
              <div key={index} className="p-6 bg-[#12121a] border border-gray-800 rounded-xl">
                <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-transparent border border-orange-500/30 rounded-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to replace your marketing team?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Join thousands of creators using VIROL to create, schedule, and optimize their content.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/#waitlist"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-amber-600 transition-all flex items-center justify-center gap-2"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/"
                className="w-full sm:w-auto px-8 py-4 bg-gray-800 text-white rounded-xl font-semibold hover:bg-gray-700 transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">V</span>
            </div>
            <span className="text-white font-semibold">VIROL</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 VIROL. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
