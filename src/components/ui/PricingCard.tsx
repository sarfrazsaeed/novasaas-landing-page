import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { PricingPlan } from '../../types'
import Button from './Button'
import Badge from './Badge'

interface PricingCardProps {
  plan: PricingPlan
  billing: 'monthly' | 'yearly'
}

/**
 * Renders a single plan. The "highlighted" plan gets a gradient border and
 * ambient glow wrapper (rendered as a separate branch below) to visually
 * lift it out of the grid as the recommended choice.
 */
export default function PricingCard({ plan, billing }: PricingCardProps) {
  const price = plan.price[billing]
  const showPrice = plan.period !== 'custom pricing' && plan.period !== 'forever'

  const content = (
    <motion.div
      className={`relative rounded-2xl p-8 flex flex-col h-full ${
        plan.highlighted
          ? 'bg-ink-900 text-white'
          : 'bg-white border border-ink-100 shadow-soft hover:shadow-lift hover:border-brand-200/70'
      }`}
      whileHover={{ y: plan.highlighted ? -6 : -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {plan.highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <Badge variant="amber" className="bg-spark text-ink-900 border-none shadow-md uppercase tracking-wide">
            Most popular
          </Badge>
        </div>
      )}

      <h3 className={`text-xl font-semibold mb-1 tracking-tight ${plan.highlighted ? 'text-white' : 'text-ink-900'}`}>
        {plan.name}
      </h3>
      <p className={`text-sm mb-6 ${plan.highlighted ? 'text-ink-200' : 'text-ink-400'}`}>{plan.description}</p>

      <div className="mb-6">
        {showPrice ? (
          <div className="flex items-end gap-1">
            <span className={`text-4xl font-bold tracking-tight ${plan.highlighted ? 'text-white' : 'text-ink-900'}`}>
              ${price}
            </span>
            <span className={`text-sm pb-1 ${plan.highlighted ? 'text-ink-300' : 'text-ink-400'}`}>
              / {plan.period}
            </span>
          </div>
        ) : (
          <div className={`text-2xl font-bold tracking-tight ${plan.highlighted ? 'text-white' : 'text-ink-900'}`}>
            {plan.period === 'forever' ? '$0' : 'Custom'}
            <span className={`block text-sm font-normal mt-1 ${plan.highlighted ? 'text-ink-300' : 'text-ink-400'}`}>
              {plan.period}
            </span>
          </div>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm">
            <Check
              className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-spark' : 'text-brand-500'}`}
              strokeWidth={2.5}
            />
            <span className={plan.highlighted ? 'text-ink-100' : 'text-ink-600'}>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={plan.highlighted ? 'primary' : 'outline'}
        className={`w-full ${
          plan.highlighted
            ? 'bg-spark bg-none text-ink-900 hover:bg-spark-light shadow-[0_8px_24px_-6px_rgba(245,180,0,0.4)] hover:shadow-[0_12px_32px_-6px_rgba(245,180,0,0.55)]'
            : ''
        }`}
      >
        {plan.cta}
      </Button>
    </motion.div>
  )

  if (!plan.highlighted) return content

  return (
    <div className="relative lg:-translate-y-4">
      {/* Ambient glow behind the highlighted plan */}
      <div
        className="absolute -inset-4 rounded-[2rem] bg-gradient-brand opacity-25 blur-2xl"
        aria-hidden="true"
      />
      {/* Gradient border */}
      <div className="relative rounded-2xl p-px bg-gradient-brand shadow-glow-lg">{content}</div>
    </div>
  )
}
