'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "What does NEXUS AI actually do?",
    answer: "Everything your marketing team does, but faster and cheaper. Writes content, edits videos, posts to social, runs ads, optimizes SEO—automatically. 24/7. No coffee breaks."
  },
  {
    question: "How fast can I get started?",
    answer: "5 minutes. Connect your accounts, train the AI on your brand voice (takes 2 mins), and watch it start creating. Seriously."
  },
  {
    question: "Will it sound like a robot?",
    answer: "Nope. Our AI analyzes your best content and mimics your exact voice. Most people can't tell the difference. Your audience definitely won't."
  },
  {
    question: "How much does it cost?",
    answer: "Beta users get 50% off forever—just $49/month (reg $99). That's less than one hour of a marketing agency's time. For unlimited AI workers."
  },
  {
    question: "What if I don't like it?",
    answer: "Cancel anytime. No contracts. No hard feelings. But honestly? Once you see 10x output with 70% less cost, you probably won't want to."
  },
  {
    question: "Is my data safe?",
    answer: "Bank-level encryption. SOC 2 certified. We never train on your data. Your secrets stay secret."
  }
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Questions? <span className="gradient-text-fire">Answers.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl border transition-all ${
                openIndex === i 
                  ? 'bg-[#12121a] border-orange-500/30' 
                  : 'bg-transparent border-gray-800 hover:border-gray-700'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-lg font-semibold text-white pr-4">{faq.question}</span>
                <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }}>
                  <ChevronDown className={`w-5 h-5 ${openIndex === i ? 'text-orange-400' : 'text-gray-500'}`} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-gray-400">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}