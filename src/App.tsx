import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Check,
  ChevronDown,
  Command,
  FileText,
  GitBranch,
  Layers3,
  Menu,
  MousePointer2,
  Plus,
  Sparkles,
  Users,
  Workflow,
  X,
  Zap,
} from 'lucide-react'
import WorkflowPreview from './components/sections/WorkflowPreview'
import WaitlistForm from './components/forms/WaitlistForm'

const nav = [
  { label: 'Product', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
]
const plans = [
  {
    name: 'Starter',
    description: 'For exploring your first automations.',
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
    description: 'For teams ready to automate more.',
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
    description: 'For more complex operations.',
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
    'NovaSaaS is a frontend portfolio concept. The sample workflows, pricing and reporting are designed to demonstrate the product experience; they do not connect to live services, accept payments or run external automation.',
  ],
  [
    'Do I need to write code?',
    'The concept is designed for a visual, no-code workflow. Try the interactive preview above to see how a trigger, condition and action fit together.',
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
      <span className="brand-mark">
        <Command size={24} strokeWidth={2.8} />
      </span>
      Nova<span>SaaS</span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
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
              Live demo <ArrowUpRight size={15} />
            </a>
            <a href="#start" className="button button-dark">
              Get started <ArrowRight size={17} />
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
            {[
              ...nav,
              { label: 'Live demo', href: '#demo' },
              { label: 'Get started', href: '#start' },
            ].map((link) => (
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
        <section className="hero page-container">
          <div className="hero-copy">
            <span className="hero-label">
              <span className="status-dot" /> THE WORKFLOW PLATFORM CONCEPT
            </span>
            <h1>
              Make work
              <br className="desktop-break" /> flow
              <span className="hero-period">.</span>
              <br /> <span className="hero-muted">Not pile up.</span>
            </h1>
            <p>
              Connect the dots between your tools, automate the repetitive, and
              create space for the work that moves you forward.
            </p>
            <div className="hero-actions">
              <a href="#demo" className="button button-lime">
                Explore the demo <ArrowRight size={20} />
              </a>
              <a href="#features" className="button button-text">
                Discover features <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <Check size={15} /> No sign-up to explore
              </span>
              <span>
                <Check size={15} /> Interactive preview
              </span>
            </div>
          </div>
          <WorkflowPreview />
        </section>
        <section
          className="use-case-strip page-container"
          aria-label="Example use cases"
        >
          <div>
            <span className="small-label">BUILT AROUND YOUR WORK</span>
            <p>One workflow. Many possibilities.</p>
          </div>
          <div className="use-case-items">
            <span>
              <Users /> Operations
            </span>
            <span>
              <Sparkles /> Marketing
            </span>
            <span>
              <Bell /> Support
            </span>
            <span>
              <FileText /> Sales
            </span>
          </div>
        </section>
        <section id="features" className="section page-container">
          <div className="section-intro">
            <div>
              <span className="section-kicker">THE PRODUCT</span>
              <h2>
                Everything in sync.
                <br /> Nothing in the way.
              </h2>
            </div>
            <p>
              From the first trigger to the last handoff, a calmer way to
              connect your team's work.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature feature-large">
              <span className="feature-icon">
                <Workflow size={23} />
              </span>
              <h3>Build visually.</h3>
              <p>
                Map your processes with triggers, conditions and actions in one
                intuitive workspace.
              </p>
              <div className="builder-art" aria-hidden="true">
                <div className="builder-node">
                  <Zap size={19} /> New event <span>01</span>
                </div>
                <div className="builder-connector" />
                <div className="builder-node builder-center">
                  <GitBranch size={19} /> Apply rule <span>02</span>
                </div>
                <div className="builder-branch">
                  <div />
                  <div />
                </div>
                <div className="builder-pair">
                  <div>
                    <Check size={16} /> Approve
                  </div>
                  <div>
                    <Bell size={16} /> Notify
                  </div>
                </div>
                <span className="builder-cursor">
                  <MousePointer2 size={16} fill="currentColor" /> Edit flow
                </span>
              </div>
            </article>
            <article className="feature feature-blue">
              <span className="feature-icon">
                <BarChart3 size={23} />
              </span>
              <h3>Know what runs.</h3>
              <p>Make activity visible with clear run history and reporting.</p>
              <div className="analytics-art">
                <div>
                  <small>EXAMPLE SUCCESS RATE</small>
                  <strong>
                    98.4<span>%</span>
                  </strong>
                  <span className="trend">
                    <ArrowUpRight size={13} /> 4.2%
                  </span>
                </div>
                <div className="large-chart" aria-hidden="true">
                  {[35, 49, 42, 64, 54, 72, 60, 84, 77, 91, 82, 100].map(
                    (value, i) => (
                      <i key={i} style={{ height: value + '%' }} />
                    ),
                  )}
                </div>
                <small>Sample reporting data</small>
              </div>
            </article>
            <article className="feature feature-lime">
              <span className="feature-icon">
                <Layers3 size={23} />
              </span>
              <h3>Keep it connected.</h3>
              <p>
                Bring forms, inboxes, projects and team updates into the same
                workflow.
              </p>
              <div className="connect-art" aria-hidden="true">
                <span>
                  <FileText />
                </span>
                <span>
                  <Users />
                </span>
                <span className="connect-main">
                  <Command size={38} />
                </span>
                <span>
                  <Bell />
                </span>
                <span>
                  <Zap />
                </span>
              </div>
            </article>
          </div>
        </section>
        <section id="how-it-works" className="how-section">
          <div className="page-container section">
            <div className="section-intro">
              <div>
                <span className="section-kicker">HOW IT WORKS</span>
                <h2>
                  Less managing.
                  <br /> More momentum.
                </h2>
              </div>
              <p>
                Three simple building blocks make the automation experience easy
                to understand.
              </p>
            </div>
            <div className="how-grid">
              {[
                {
                  icon: Layers3,
                  name: 'Connect',
                  text: 'Choose the source of an event, from an intake form to a scheduled update.',
                },
                {
                  icon: GitBranch,
                  name: 'Configure',
                  text: 'Add a condition to determine what happens next and where the information goes.',
                },
                {
                  icon: Zap,
                  name: 'Run',
                  text: 'Launch the flow and see each step complete in the interactive sandbox.',
                },
              ].map((step, index) => (
                <article key={step.name}>
                  <div className="how-card-top">
                    <step.icon size={30} />
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{step.name}.</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
            <a className="button button-dark" href="#demo">
              Try a sample workflow <ArrowRight size={18} />
            </a>
          </div>
        </section>
        <section
          id="pricing"
          className="page-container section pricing-section"
        >
          <div className="section-intro">
            <div>
              <span className="section-kicker">PRICING CONCEPT</span>
              <h2>Room to grow.</h2>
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
                className={`price-card ${i === 1 ? 'price-featured' : ''}`}
              >
                <div className="price-top">
                  <h3>{plan.name}</h3>
                  {i === 1 && <span>Popular</span>}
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
                  className={`button ${i === 1 ? 'button-lime' : 'button-outline'}`}
                >
                  Explore {plan.name} <ArrowRight size={17} />
                </a>
                <ul>
                  {plan.actions.map((action) => (
                    <li key={action}>
                      <Check size={17} /> {action}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section id="faq" className="page-container section faq-section">
          <div>
            <span className="section-kicker">FAQ</span>
            <h2>
              Good questions.
              <br /> Clear answers.
            </h2>
            <p>Everything you need to know about this product concept.</p>
          </div>
          <div className="faq-list">
            {questions.map(([question, answer], index) => (
              <article key={question}>
                <h3>
                  <button
                    aria-expanded={openFaq === index}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    {question}
                    {openFaq === index ? (
                      <ChevronDown size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </button>
                </h3>
                <div id={`faq-answer-${index}`} hidden={openFaq !== index}>
                  <p>{answer}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="start" className="page-container cta-container">
          <div className="cta">
            <div className="cta-decoration" aria-hidden="true">
              <Command size={310} strokeWidth={0.65} />
            </div>
            <div>
              <span className="section-kicker">THE NEXT STEP</span>
              <h2>
                Make time for
                <br /> what matters.
              </h2>
              <p>
                Experience the signup flow. No account or subscription will be
                created.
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
          <p>An automation product concept by Sarfraz Saeed.</p>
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
