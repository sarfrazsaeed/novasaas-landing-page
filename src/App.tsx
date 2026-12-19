import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  Circle,
  Command,
  FileText,
  GitBranch,
  Layers3,
  Menu,
  Plus,
  Sparkles,
  Users,
  X,
  Zap,
  Activity,
  Box,
  CircleDot,
  Globe2,
  Mail,
  Play,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import WorkflowPreview from './components/sections/WorkflowPreview'
import WaitlistForm from './components/forms/WaitlistForm'

const nav = [
  { label: 'Product', href: '#features' },
  { label: 'Workflows', href: '#demo' },
  { label: 'Pricing', href: '#pricing' },
]
const plans = [
  {
    name: 'Starter',
    description: 'Get your first workflows moving.',
    monthly: 0,
    annual: 0,
    actions: [
      '3 active workflows',
      '500 monthly tasks',
      'Core workflow templates',
      '7-day run history',
    ],
  },
  {
    name: 'Pro',
    description: 'Power your entire team.',
    monthly: 29,
    annual: 24,
    actions: [
      'Unlimited workflows',
      '50,000 monthly tasks',
      'Shared team workspace',
      '90-day run history',
      'Priority support',
    ],
  },
  {
    name: 'Scale',
    description: 'More control for complex operations.',
    monthly: 79,
    annual: 65,
    actions: [
      'Everything in Pro',
      '200,000 monthly tasks',
      'Advanced access controls',
      'Extended reporting',
      'Dedicated onboarding',
    ],
  },
]
const questions = [
  [
    'Is NovaSaaS a real automation service?',
    'NovaSaaS is a frontend portfolio concept. The sample workflows, pricing and reporting demonstrate a product experience; they do not connect to live services, accept payments or run external automation.',
  ],
  [
    'Do I need to write code?',
    'The concept is designed for a visual, no-code workflow. Try the interactive studio above to see how triggers, conditions and actions fit together.',
  ],
  [
    'Can I try a sample without signing up?',
    'Yes. Choose any of the three sample workflows and press Run sample. Every step is simulated locally in your browser.',
  ],
  [
    'How does the annual pricing work?',
    'Use the billing switch to compare illustrative monthly prices with the equivalent monthly rate on an annual plan. No subscription is created.',
  ],
  [
    'What happens to an email entered in the form?',
    'The form demonstrates validation and a simulated submission. It does not send or retain your email.',
  ],
]

function Brand() {
  return (
    <a href="#top" className="brand" aria-label="NovaSaaS home">
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      nova<span>saas.</span>
    </a>
  )
}

function MetricChart() {
  const bars = [
    28, 45, 32, 57, 39, 61, 56, 72, 60, 85, 78, 100, 83, 93, 76, 91, 88, 99, 92,
    100,
  ]
  return (
    <div className="metric-visual">
      <div className="chart-title">
        <span>
          <Activity size={15} /> Workflow activity
        </span>
        <small>Last 7 days · Demo</small>
      </div>
      <div className="metric-number">
        98.4<span>%</span>
        <small>
          <ArrowUpRight size={13} /> 4.2%
        </small>
      </div>
      <p>Successful runs</p>
      <div className="chart-wrap">
        <div className="chart-axis">
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
        </div>
        <div className="chart-bars">
          {bars.map((bar, i) => (
            <i
              key={i}
              style={{ height: bar + '%', animationDelay: i * 35 + 'ms' }}
            />
          ))}
        </div>
      </div>
      <div className="chart-labels">
        <span>Mon</span>
        <span>Wed</span>
        <span>Fri</span>
        <span>Sun</span>
      </div>
    </div>
  )
}

function Connections() {
  const nodes = [
    { icon: Mail, name: 'Email', className: 'node-a' },
    { icon: FileText, name: 'Forms', className: 'node-b' },
    { icon: Users, name: 'CRM', className: 'node-c' },
    { icon: Bell, name: 'Alerts', className: 'node-d' },
  ]
  return (
    <div
      className="connection-visual"
      aria-label="Illustration of connected workflow tools"
    >
      <div className="connection-orbit orbit-one" />
      <div className="connection-orbit orbit-two" />
      <div className="connection-orbit orbit-three" />
      <div className="connection-hub">
        <Command size={35} />
      </div>
      {nodes.map((n) => (
        <div key={n.name} className={'connection-node ' + n.className}>
          <n.icon size={19} />
          <span>{n.name}</span>
        </div>
      ))}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  useEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    )
      return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-arrived')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.13 },
    )
    document
      .querySelectorAll('[data-reveal]')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return (
    <div id="top" className="nova-site">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="page-container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a href="#demo" className="header-demo">
              Live demo <ArrowUpRight size={14} />
            </a>
            <a href="#start" className="button button-primary">
              Get started <ArrowRight size={16} />
            </a>
          </div>
          <button
            className="mobile-menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav
            className="mobile-nav page-container"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            {[...nav, { label: 'Get started', href: '#start' }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <ArrowRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-art" />
            <div className="hero-shade" />
            <div className="visual-grid" />
          </div>
          <div className="page-container hero-inner">
            <div className="hero-copy">
              <div className="hero-kicker">
                <Sparkles size={15} /> INTELLIGENT WORKFLOW AUTOMATION
              </div>
              <h1 id="hero-title">
                Work in
                <br />
                perfect <em>motion.</em>
              </h1>
              <p>
                Orchestrate your tools, teams and tasks in one fluid workspace.
                Less busywork. More room for the extraordinary.
              </p>
              <div className="hero-actions">
                <a href="#demo" className="button button-primary">
                  Explore the studio <ArrowRight size={19} />
                </a>
                <a href="#features" className="button button-secondary">
                  <Play size={15} fill="currentColor" /> Discover product
                </a>
              </div>
              <span className="hero-note">
                <span className="live-dot" /> Interactive product concept · No
                sign-up needed
              </span>
            </div>
            <div className="hero-footer">
              <span>EXPLORE THE WORKFLOW STUDIO</span>
              <a
                href="#demo"
                aria-label="Scroll to interactive workflow studio"
              >
                <ArrowDown size={19} />
              </a>
            </div>
          </div>
        </section>
        <section id="demo" className="studio-section page-container">
          <div className="section-top" data-reveal>
            <div>
              <span className="section-kicker">
                <CircleDot size={13} /> THE WORKFLOW STUDIO
              </span>
              <h2>
                See the moving parts.
                <br />
                <span>Make them work together.</span>
              </h2>
            </div>
            <p>
              Choose a workflow, inspect any step, then run it. Experience the
              control of a visual automation workspace.
            </p>
          </div>
          <WorkflowPreview />
          <div className="studio-foot">
            <span>
              <span className="live-dot" /> Sandbox · All runs are local
              simulations
            </span>
            <span>
              Switch templates to explore different workflows{' '}
              <ArrowUpRight size={13} />
            </span>
          </div>
        </section>
        <section
          className="teams-band page-container"
          aria-label="Example teams"
        >
          <p>Built for the way your team works.</p>
          <div className="team-list">
            {[
              { icon: Layers3, name: 'Operations' },
              { icon: Sparkles, name: 'Marketing' },
              { icon: Bell, name: 'Support' },
              { icon: Users, name: 'Sales' },
            ].map((team) => (
              <span key={team.name}>
                <team.icon size={23} />
                {team.name}
              </span>
            ))}
          </div>
        </section>
        <section id="features" className="section page-container">
          <div className="section-top" data-reveal>
            <div>
              <span className="section-kicker">
                <Box size={14} /> THE PLATFORM
              </span>
              <h2>
                Clarity at every step.
                <br />
                <span>Complexity, out of sight.</span>
              </h2>
            </div>
            <p>
              Everything you need to design precise, observable workflows
              without losing the bigger picture.
            </p>
          </div>
          <div className="bento-grid">
            <article data-reveal className="bento-card bento-builder">
              <div className="bento-copy">
                <span className="feature-icon">
                  <Workflow size={20} />
                </span>
                <h3>Design without friction.</h3>
                <p>
                  Build with clear triggers, branching decisions and actions
                  that fit together naturally.
                </p>
              </div>
              <div className="builder-visual">
                <div className="builder-toolbar">
                  <span>
                    <Circle size={9} fill="currentColor" /> Approval automation
                  </span>
                  <span>Sample flow</span>
                </div>
                <div className="builder-node">
                  <span className="builder-icon">
                    <Zap size={17} />
                  </span>
                  <div>
                    <small>TRIGGER</small>
                    <strong>New request</strong>
                  </div>
                  <span className="builder-tag">Form</span>
                </div>
                <div className="builder-line" />
                <div className="builder-node builder-highlight">
                  <span className="builder-icon">
                    <GitBranch size={17} />
                  </span>
                  <div>
                    <small>CONDITION</small>
                    <strong>Budget approved?</strong>
                  </div>
                  <span className="builder-tag">Rule</span>
                </div>
                <div className="branch-line">
                  <i />
                  <i />
                </div>
                <div className="builder-branches">
                  <div>
                    <Check size={16} />
                    <span>Approve</span>
                  </div>
                  <div>
                    <Bell size={16} />
                    <span>Review</span>
                  </div>
                </div>
              </div>
            </article>
            <article data-reveal className="bento-card bento-metric">
              <div className="bento-copy">
                <span className="feature-icon">
                  <Activity size={20} />
                </span>
                <h3>Know how work flows.</h3>
                <p>See what ran, what passed, and where attention is needed.</p>
              </div>
              <MetricChart />
            </article>
            <article data-reveal className="bento-card bento-connect">
              <div className="bento-copy">
                <span className="feature-icon">
                  <Globe2 size={20} />
                </span>
                <h3>One connected workspace.</h3>
                <p>
                  Move information between the tools your team already
                  understands.
                </p>
              </div>
              <Connections />
            </article>
            <article data-reveal className="bento-card bento-control">
              <div className="bento-copy">
                <span className="feature-icon">
                  <ShieldCheck size={20} />
                </span>
                <h3>Control in the details.</h3>
                <p>Review each step before a workflow moves on.</p>
              </div>
              <div className="log-visual">
                <div>
                  <span className="log-icon">
                    <Check size={16} />
                  </span>
                  <span>
                    <strong>Trigger received</strong>
                    <small>Request validated</small>
                  </span>
                  <time>0.2s</time>
                </div>
                <div>
                  <span className="log-icon">
                    <Check size={16} />
                  </span>
                  <span>
                    <strong>Condition matched</strong>
                    <small>Rule evaluated</small>
                  </span>
                  <time>0.6s</time>
                </div>
                <div>
                  <span className="log-icon">
                    <Check size={16} />
                  </span>
                  <span>
                    <strong>Action completed</strong>
                    <small>Sample delivered</small>
                  </span>
                  <time>1.2s</time>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section
          id="pricing"
          className="page-container section pricing-section"
        >
          <div className="section-top" data-reveal>
            <div>
              <span className="section-kicker">
                <Layers3 size={14} /> FLEXIBLE BY DESIGN
              </span>
              <h2>Scale at your own pace.</h2>
              <p className="price-intro">
                Illustrative plans for every stage of a team's automation
                journey.
              </p>
            </div>
            <div className="billing" role="group" aria-label="Billing interval">
              <button aria-pressed={!annual} onClick={() => setAnnual(false)}>
                Monthly
              </button>
              <button aria-pressed={annual} onClick={() => setAnnual(true)}>
                Yearly <span>Save up to 18%</span>
              </button>
            </div>
          </div>
          <div className="pricing-grid">
            {plans.map((plan, i) => (
              <article
                key={plan.name}
                className={'price-card ' + (i === 1 ? 'price-featured' : '')}
              >
                <div className="price-top">
                  <h3>{plan.name}</h3>
                  {i === 1 && <span>Most popular</span>}
                </div>
                <p>{plan.description}</p>
                <div className="price-value">
                  ${annual ? plan.annual : plan.monthly}
                  <small>/ month</small>
                </div>
                <p className="billing-note">
                  {plan.monthly === 0
                    ? 'Free concept plan'
                    : annual
                      ? `$${plan.annual * 12} per year`
                      : 'Billed monthly'}{' '}
                  · illustrative pricing
                </p>
                <a
                  href="#start"
                  className={
                    'button ' +
                    (i === 1 ? 'button-primary' : 'button-secondary')
                  }
                >
                  Explore {plan.name}
                  <ArrowRight size={17} />
                </a>
                <ul>
                  {plan.actions.map((action) => (
                    <li key={action}>
                      <Check size={17} />
                      {action}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section id="faq" className="page-container section faq-section">
          <div>
            <span className="section-kicker">
              <CircleDot size={14} /> FAQ
            </span>
            <h2>
              Good questions.
              <br />
              <span>Clear answers.</span>
            </h2>
            <p>Everything you need to know about the NovaSaaS concept.</p>
          </div>
          <div className="faq-list">
            {questions.map(([q, a], i) => (
              <article key={q}>
                <h3>
                  <button
                    aria-expanded={openFaq === i}
                    aria-controls={'faq-answer-' + i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {q}
                    {openFaq === i ? (
                      <ChevronDown size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </button>
                </h3>
                <div id={'faq-answer-' + i} hidden={openFaq !== i}>
                  <p>{a}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="start" className="page-container cta-container">
          <div className="cta" data-reveal>
            <div className="cta-art" aria-hidden="true" />
            <div>
              <h2>
                Make space
                <br />
                for <em>more.</em>
              </h2>
              <p>
                Explore the signup experience. No account or subscription will
                be created.
              </p>
            </div>
            <div className="cta-form">
              <WaitlistForm />
              <p className="cta-note">Demo only. No email is sent or stored.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="page-container footer">
        <div>
          <Brand />
          <p>Independent product concept by Sarfraz Saeed.</p>
        </div>
        <nav aria-label="Footer navigation">
          {[...nav, { label: 'FAQ', href: '#faq' }].map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <span className="footer-note">Portfolio project · Demo only</span>
      </footer>
    </div>
  )
}
export default App
