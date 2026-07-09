import { ArrowRight } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import Button from '../ui/Button'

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
          Join 12,000+ teams already automating their busywork with NovaSaaS. Set up your first workflow in
          minutes — no credit card required.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="primary"
            size="lg"
            href="#pricing"
            className="bg-spark bg-none text-ink-900 shadow-[0_8px_30px_-8px_rgba(245,180,0,0.45)] hover:shadow-[0_12px_40px_-8px_rgba(245,180,0,0.65)] hover:bg-spark-light"
          >
            Start your free trial
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            href="#faq"
            className="border-white/20 text-white hover:border-white/40 hover:bg-white/10 backdrop-blur-sm"
          >
            Read the FAQ
          </Button>
        </div>
      </AnimatedSection>
    </section>
  )
}
