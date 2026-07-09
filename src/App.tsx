import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import HowItWorks from './components/sections/HowItWorks'
import CTA from './components/sections/CTA'
import SectionFallback from './components/ui/SectionFallback'

// Below-the-fold sections are code-split so the initial bundle only pays
// for what's visible above the fold (Hero/Features/HowItWorks). Each gets
// its own Suspense boundary so a slow chunk doesn't block the others.
const Pricing = lazy(() => import('./components/sections/Pricing'))
const Testimonials = lazy(() => import('./components/sections/Testimonials'))
const FAQ = lazy(() => import('./components/sections/FAQ'))

function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white"
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Features />
        <HowItWorks />
        <Suspense fallback={<SectionFallback />}>
          <Pricing />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <FAQ />
        </Suspense>
        <CTA />
      </main>
      <Footer />
    </motion.div>
  )
}

export default App
