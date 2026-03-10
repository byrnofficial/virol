'use client';

import { motion } from 'framer-motion';
import { Shield, Mail, Sparkles } from 'lucide-react';
import { MarketingLayout } from '@/components/layout/MarketingLayout';

const sections = [
  {
    title: '1. Introduction',
    content: `VIROL ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered marketing platform.`,
  },
  {
    title: '2. Information We Collect',
    content: `We collect information that you provide directly to us, including:`,
    list: [
      'Account information (name, email, password)',
      'Payment information (processed securely through our payment providers)',
      'Content you create or upload to our platform',
      'Social media account connections (with your permission)',
      'Communications with our support team',
    ],
  },
  {
    title: '3. How We Use Your Information',
    content: `We use the information we collect to:`,
    list: [
      'Provide and maintain our services',
      'Generate AI-powered content based on your inputs',
      'Process payments and manage your account',
      'Communicate with you about updates and promotions',
      'Improve our AI models and platform features',
      'Comply with legal obligations',
    ],
  },
  {
    title: '4. Data Security',
    content: `We implement industry-standard security measures to protect your data. This includes encryption in transit and at rest, secure data centers, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: '5. Your Rights',
    content: `Depending on your location, you may have the right to:`,
    list: [
      'Access the personal information we hold about you',
      'Request correction of inaccurate information',
      'Request deletion of your personal data',
      'Object to or restrict certain processing activities',
      'Data portability',
    ],
  },
  {
    title: '6. Third-Party Services',
    content: `We integrate with third-party services (social media platforms, payment processors) to provide our services. These services have their own privacy policies, and we encourage you to review them.`,
  },
  {
    title: '7. Cookies and Tracking',
    content: `We use cookies and similar tracking technologies to enhance your experience on our platform. You can control cookie settings through your browser preferences.`,
  },
  {
    title: '8. Data Retention',
    content: `We retain your personal information for as long as necessary to provide our services and comply with legal obligations. When you delete your account, we will delete or anonymize your data within 30 days, except where we are required to retain it by law.`,
  },
  {
    title: '9. Contact Us',
    content: `If you have any questions about this Privacy Policy, please contact us at `,
    link: { text: 'growth@virol.io', href: 'mailto:growth@virol.io' },
  },
];

export default function PrivacyPage() {
  return (
    <MarketingLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 mb-8"
            >
              <Shield className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 text-sm font-medium">Legal</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Privacy{' '}
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Policy
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-400"
            >
              Last updated: March 5, 2025
            </motion.p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="prose prose-invert max-w-none"
              >
                <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
                <p className="text-gray-400 leading-relaxed">
                  {section.content}
                  {section.link && (
                    <a 
                      href={section.link.href}
                      className="text-orange-400 hover:text-orange-300 transition-colors"
                    >
                      {section.link.text}
                    </a>
                  )}
                </p>
                {section.list && (
                  <ul className="mt-4 space-y-2">
                    {section.list.map((item) => (
                      <li key={item} className="text-gray-400 flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-orange-950/30 to-[#0a0a0a] border border-orange-500/20 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Have questions?</h3>
            <p className="text-gray-400 mb-4">
              Our team is here to help with any privacy concerns.
            </p>
            <a 
              href="mailto:growth@virol.io"
              className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
            >
              growth@virol.io
            </a>
          </motion.div>
        </div>
      </section>
    </MarketingLayout>
  );
}
