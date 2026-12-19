import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleDot,
  Clock3,
  Command,
  FileText,
  GitBranch,
  LayoutGrid,
  Mail,
  Play,
  Plus,
  ScanLine,
  Users,
  Workflow,
  Zap,
} from 'lucide-react'

const examples = [
  {
    label: 'Lead routing',
    name: 'Inbound lead routing',
    trigger: 'New lead received',
    source: 'Website form',
    decision: 'Enrich & qualify',
    rule: 'Score above 70',
    action: 'Assign to sales',
    destination: 'Sales workspace',
    icon: Users,
    time: '1.2s',
  },
  {
    label: 'Client onboarding',
    name: 'Client onboarding',
    trigger: 'Contract signed',
    source: 'Client intake',
    decision: 'Create project',
    rule: 'Match service package',
    action: 'Send welcome email',
    destination: 'Client inbox',
    icon: Mail,
    time: '1.8s',
  },
  {
    label: 'Weekly reporting',
    name: 'Weekly reporting',
    trigger: 'Monday, 9:00 AM',
    source: 'Scheduled event',
    decision: 'Collect activity',
    rule: 'Last seven days',
    action: 'Publish summary',
    destination: 'Team workspace',
    icon: FileText,
    time: '2.4s',
  },
]

export default function WorkflowPreview() {
  const [active, setActive] = useState(0)
  const [stage, setStage] = useState(-1)
  const [runs, setRuns] = useState(128)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const example = examples[active]
  const running = stage >= 0 && stage < 3
  useEffect(() => {
    if (!running) return
    timeout.current = setTimeout(() => {
      setStage(stage + 1)
      if (stage === 2) setRuns((value) => value + 1)
    }, 450)
    return () => {
      if (timeout.current) clearTimeout(timeout.current)
    }
  }, [stage, running])
  const choose = (index: number) => {
    if (timeout.current) clearTimeout(timeout.current)
    setStage(-1)
    setActive(index)
  }
  const steps = [
    {
      title: example.trigger,
      subtitle: example.source,
      type: 'TRIGGER',
      icon: Zap,
      color: 'lime',
    },
    {
      title: example.decision,
      subtitle: example.rule,
      type: 'CONDITION',
      icon: GitBranch,
      color: 'purple',
    },
    {
      title: example.action,
      subtitle: example.destination,
      type: 'ACTION',
      icon: example.icon,
      color: 'blue',
    },
  ]

  return (
    <div className="workflow-example" id="demo">
      <div className="preview-shell">
        <div className="preview-top">
          <div className="preview-brand">
            <span className="mini-mark">
              <Command size={15} />
            </span>{' '}
            Nova<span>space</span>
          </div>
          <div className="preview-breadcrumb">
            <span>Workflows</span>
            <ArrowRight size={12} />
            <span>{example.name}</span>
          </div>
          <span className="preview-avatar" aria-label="Sample user">
            N
          </span>
        </div>
        <div className="preview-body">
          <aside
            className="preview-sidebar"
            aria-label="Illustrative workspace navigation"
          >
            <LayoutGrid size={17} />
            <span className="side-active">
              <Workflow size={17} />
            </span>
            <ScanLine size={17} />
            <Clock3 size={17} />
            <span className="side-plus">
              <Plus size={16} />
            </span>
          </aside>
          <div className="preview-main">
            <div className="preview-toolbar">
              <div>
                <span className="preview-small">WORKFLOW / DRAFT</span>
                <h2>{example.name}</h2>
              </div>
              <button
                className="run-button"
                disabled={running}
                onClick={() => setStage(0)}
              >
                <Play size={13} fill="currentColor" />{' '}
                {running ? 'Running…' : 'Run sample'}
              </button>
            </div>
            <div className="preview-workarea">
              <div className="diagram">
                {steps.map((step, index) => {
                  const Icon = step.icon
                  const completed = stage > index
                  return (
                    <div className="diagram-group" key={step.type}>
                      {index > 0 && (
                        <div className="wire">
                          <ArrowDown size={12} />
                        </div>
                      )}
                      <div
                        className={`diagram-step ${stage === index ? 'step-running' : ''} ${completed ? 'step-done' : ''}`}
                      >
                        <span className={`node-icon ${step.color}`}>
                          <Icon size={17} />
                        </span>
                        <div>
                          <span className="step-type">{step.type}</span>
                          <strong>{step.title}</strong>
                          <small>{step.subtitle}</small>
                        </div>
                        {completed ? (
                          <Check size={15} className="node-check" />
                        ) : (
                          <CircleDot size={13} className="node-indicator" />
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="run-inspector">
                <div className="inspector-title">
                  <span>Run activity</span>
                  <ChevronDown size={13} />
                </div>
                <div className="inspector-status">
                  <span className={`status-dot ${running ? 'pulsing' : ''}`} />{' '}
                  {running
                    ? 'In progress'
                    : stage === 3
                      ? 'Successful'
                      : 'Ready to run'}
                </div>
                <div className="inspector-line">
                  <span>Sample runs</span>
                  <strong>{runs}</strong>
                </div>
                <div className="inspector-line">
                  <span>Steps passed</span>
                  <strong>{Math.max(0, stage)}/3</strong>
                </div>
                <div className="inspector-line">
                  <span>Duration</span>
                  <strong>{stage === 3 ? example.time : '—'}</strong>
                </div>
                <div className="mini-chart" aria-hidden="true">
                  {[26, 42, 34, 58, 46, 70, 57, 81, 67, 92, 76, 100].map(
                    (height, i) => (
                      <i key={i} style={{ height: height + '%' }} />
                    ),
                  )}
                </div>
                <span className="inspector-note">Illustrative data</span>
              </div>
            </div>
            <div className="preview-bottom">
              <span>
                <span className="status-dot" /> Sandbox mode
              </span>
              <span>
                No external actions <ArrowUpRight size={11} />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="preview-controls">
        <div
          className="example-tabs"
          role="group"
          aria-label="Choose a sample workflow"
        >
          {examples.map((item, index) => (
            <button
              key={item.label}
              aria-pressed={active === index}
              onClick={() => choose(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="live-caption">
          <span className="status-dot" /> Interactive demo
        </span>
      </div>
      <p className="sr-only" role="status">
        {running
          ? `Running step ${stage + 1} of 3`
          : stage === 3
            ? 'Sample run completed. All three steps passed.'
            : `${example.name} ready to run.`}
      </p>
    </div>
  )
}
