import AnimatedSection from '../ui/AnimatedSection'
import WaitlistForm from '../forms/WaitlistForm'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink-900 section-padding">
      <div className="absolute inset-0 bg-mesh-glow" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black_30%,transparent_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-noise opacity-[0.035] mix-blend-overlay" aria-hidden="true" />

      <AnimatedSection className="container-page relative text-center">
        <h2 className="font-display font-extrabold text-[clamp(2rem,1.2rem+3vw,3.5rem)] leading-[1.1] text-white tracking-tight max-w-3xl mx-auto">
          Ready to give your team <span className="bg-gradient-to-r from-amber-300 via-spark to-amber-500 bg-clip-text text-transparent">hours back</span>?
        </h2>
        <p className="mt-5 text-base sm:text-lg text-ink-200 leading-relaxed max-w-xl mx-auto">
          Join 12,000+ teams already automating their busywork with NovaSaaS. Enter your email to get started —
          no credit card required.
        </p>
        <div className="mt-10 flex justify-center">
          <WaitlistForm />
        </div>
        <p className="mt-6 text-sm text-ink-300">
          Prefer to browse first?{' '}
          <a
            href="#faq"
            className="font-medium text-white underline underline-offset-4 hover:text-spark transition-colors"
          >
            Read the FAQ
          </a>
        </p>
      </AnimatedSection>
    </section>
  )
}
