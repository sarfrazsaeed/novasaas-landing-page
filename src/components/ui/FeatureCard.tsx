import { motion } from 'framer-motion'
import type { Feature } from '../../types'

export default function FeatureCard({ icon: Icon, title, description }: Feature) {
  return (
    <motion.div
      className="feature-card group"
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
    >
      <div className="relative w-12 h-12 rounded-xl mb-5 flex items-center justify-center bg-gradient-to-br from-brand-50 to-violet-50 text-brand-600 ring-1 ring-inset ring-brand-100 group-hover:ring-brand-300 group-hover:shadow-glow transition-all duration-300">
        <div className="absolute inset-0 rounded-xl bg-gradient-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Icon className="relative w-5 h-5 group-hover:text-white transition-colors duration-300" strokeWidth={2} />
      </div>
      <h3 className="text-lg font-semibold text-ink-900 mb-2 tracking-tight">{title}</h3>
      <p className="text-sm text-ink-400 leading-relaxed">{description}</p>
    </motion.div>
  )
}
