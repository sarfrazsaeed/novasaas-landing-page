import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { mockJoinWaitlist } from '../../lib/mockApi'

const schema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email to get started')
    .email('Enter a valid email address'),
})
type Values = z.infer<typeof schema>

export default function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false)
  const [failure, setFailure] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })
  const onSubmit = async ({ email }: Values) => {
    setFailure(false)
    try {
      await mockJoinWaitlist(email)
      setSubmitted(true)
      reset()
    } catch {
      setFailure(true)
    }
  }
  if (submitted)
    return (
      <div className="demo-success">
        <div role="status">
          <CheckCircle2 size={22} /> Demo complete. No email was sent.
        </div>
        <button type="button" onClick={() => setSubmitted(false)}>
          Try again <ArrowRight size={15} />
        </button>
      </div>
    )
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="demo-form">
      <label htmlFor="waitlist-email">Work email</label>
      <div className="form-row">
        <input
          id="waitlist-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'waitlist-error' : undefined}
          {...register('email')}
        />
        <button
          type="submit"
          className="button button-lime"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="spin" size={17} /> Joining…
            </>
          ) : (
            <>
              Join the waitlist <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
      {errors.email && (
        <p role="alert" id="waitlist-error">
          {errors.email.message}
        </p>
      )}
      {failure && (
        <p role="alert">The sample could not complete. Please try again.</p>
      )}
    </form>
  )
}
