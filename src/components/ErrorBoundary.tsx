import { Component, type ErrorInfo, type ReactNode } from 'react'
import { RefreshCcw } from 'lucide-react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

/**
 * Top-level safety net so a render error in any section shows an on-brand
 * fallback instead of a blank page or a raw stack trace.
 */
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in app tree:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative min-h-screen flex items-center justify-center bg-ink-900 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-mesh-glow" aria-hidden="true" />
          <div className="relative text-center max-w-md">
            <p className="eyebrow justify-center mb-4 text-violet-300">Something went wrong</p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              We hit a snag loading this page
            </h1>
            <p className="mt-4 text-ink-200 leading-relaxed">
              Please try reloading. If the problem keeps happening, come back a little later.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary mt-8 bg-spark bg-none text-ink-900 hover:bg-spark-light shadow-[0_8px_30px_-8px_rgba(245,180,0,0.45)]"
            >
              <RefreshCcw className="w-4 h-4" aria-hidden="true" />
              Reload page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
