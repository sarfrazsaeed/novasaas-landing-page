import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faqItems } from '../../data/content'
import AnimatedSection from '../ui/AnimatedSection'

/**
 * Single-open accordion (opening one question closes any other) with the
 * first item expanded by default so the panel structure is visible on load.
 */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  // Escape closes the open panel and returns focus to its trigger button
  useEffect(() => {
    if (openIndex === null) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenIndex(null)
        triggerRefs.current[openIndex]?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [openIndex])

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-page max-w-3xl">
        <AnimatedSection className="text-center">
          <span className="eyebrow justify-center mb-4">Frequently asked questions</span>
          <h2 className="section-heading">
            Still have <span className="text-gradient-brand">questions?</span>
          </h2>
          <p className="section-subtitle">
            Can&rsquo;t find the answer you&rsquo;re looking for? Reach out to our support team and we&rsquo;ll
            get back to you within a day.
          </p>
        </AnimatedSection>

        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            const buttonId = `faq-trigger-${index}`
            const panelId = `faq-panel-${index}`
            return (
              <div
                key={item.question}
                className={`rounded-2xl overflow-hidden bg-white transition-all duration-300 ${
                  isOpen ? 'border border-brand-200 shadow-soft' : 'border border-ink-100 hover:border-ink-200'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    ref={(el) => {
                      triggerRefs.current[index] = el
                    }}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 min-h-[44px]"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className={`font-semibold text-sm sm:text-base transition-colors ${isOpen ? 'text-brand-700' : 'text-ink-900'}`}>
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex-shrink-0 transition-colors ${isOpen ? 'text-brand-500' : 'text-ink-400'}`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-4 sm:pb-5 text-sm text-ink-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
