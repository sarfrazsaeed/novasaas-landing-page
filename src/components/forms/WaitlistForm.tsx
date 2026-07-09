import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'
import Button from '../ui/Button'
import { mockJoinWaitlist } from '../../lib/mockApi'

const waitlistSchema = z.object({
  email: z
    .string()
    .min(1, 'Enter your email to get started')
    .email('Enter a valid email address'),
})

type WaitlistFormValues = z.infer<typeof waitlistSchema>

/**
 * Email capture form used in the CTA section. Validates with Zod via
 * react-hook-form, submits through a mock API call (no backend yet), and
 * swaps to a success state on completion. Submission errors are treated as
 * exceptional since the mock never rejects; a real backend integration
 * would add an error branch here.
 */
export default function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
  })

  const onSubmit = async (data: WaitlistFormValues) => {
    await mockJoinWaitlist(data.email)
    setSubmitted(true)
    reset()
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4 text-emerald-200 max-w-md w-full mx-auto"
      >
        <CheckCircle2 className="w-5 h-5 shrink-0" />
        <span className="text-sm font-medium">You&rsquo;re on the list — we&rsquo;ll be in touch soon.</span>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row items-start gap-3">
        <div className="flex-1 w-full">
          <label htmlFor="waitlist-email" className="sr-only">
            Work email
          </label>
          <input
            id="waitlist-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'waitlist-email-error' : undefined}
            className={`w-full rounded-xl border bg-white/[0.06] backdrop-blur-sm px-4 py-3.5 text-sm text-white placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-spark/50 transition-colors ${
              errors.email ? 'border-red-400/60' : 'border-white/15'
            }`}
            {...register('email')}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                key="error"
                id="waitlist-email-error"
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 text-left text-sm text-red-300"
              >
                {errors.email.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto shrink-0 bg-spark bg-none text-ink-900 shadow-[0_8px_30px_-8px_rgba(245,180,0,0.45)] hover:shadow-[0_12px_40px_-8px_rgba(245,180,0,0.65)] hover:bg-spark-light"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              Joining…
            </>
          ) : (
            'Join the waitlist'
          )}
        </Button>
      </div>
    </form>
  )
}
