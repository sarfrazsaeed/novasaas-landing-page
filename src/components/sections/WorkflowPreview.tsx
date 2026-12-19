import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  CircleDot,
  Clock3,
  Command,
  FileText,
  GitBranch,
  LayoutGrid,
  Mail,
  Play,
  RotateCcw,
  Users,
  Workflow,
  Zap,
  Braces,
  CheckCircle2,
  SlidersHorizontal,
  Terminal,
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
    payloads: [
      '{ "lead": "Taylor", "source": "web" }',
      '{ "score": 84, "qualified": true }',
      '{ "assigned": "Sales team" }',
    ],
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
    payloads: [
      '{ "contract": "signed", "client": "Acme" }',
      '{ "package": "Growth", "project": "ready" }',
      '{ "welcome_email": "simulated" }',
    ],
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
    payloads: [
      '{ "schedule": "weekly", "day": "Mon" }',
      '{ "period": 7, "runs": 128 }',
      '{ "summary": "ready" }',
    ],
  },
]

export default function WorkflowPreview() {
  const [active, setActive] = useState(0)
  const [stage, setStage] = useState(-1)
  const [selected, setSelected] = useState(0)
  const [runs, setRuns] = useState(128)
  const [showOutput, setShowOutput] = useState(false)
  const example = examples[active]
  const running = stage >= 0 && stage < 3
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      setStage(stage + 1)
      if (stage === 2) setRuns((v) => v + 1)
    }, 540)
    return () => clearTimeout(timer)
  }, [stage, running])
  const choose = (index: number) => {
    setStage(-1)
    setActive(index)
    setSelected(0)
    setShowOutput(false)
  }
  const steps = [
    {
      title: example.trigger,
      subtitle: example.source,
      type: 'TRIGGER',
      icon: Zap,
      color: 'lavender',
    },
    {
      title: example.decision,
      subtitle: example.rule,
      type: 'CONDITION',
      icon: GitBranch,
      color: 'blue',
    },
    {
      title: example.action,
      subtitle: example.destination,
      type: 'ACTION',
      icon: example.icon,
      color: 'mint',
    },
  ]
  const current = steps[selected]
  const SelectedIcon = current.icon
  return (
    <div className="workflow-example">
      <div className="preview-shell">
        <div className="preview-top">
          <div className="preview-brand">
            <span className="mini-mark">
              <Command size={17} />
            </span>
            nova<span>studio</span>
          </div>
          <div className="preview-breadcrumb">
            <span>Workflows</span>
            <ArrowRight size={12} />
            <span>{example.name}</span>
          </div>
          <span className="sandbox-chip">
            <span className="live-dot" /> Sandbox
          </span>
          <span className="preview-avatar" aria-label="Sample user">
            N
          </span>
        </div>
        <div className="preview-body">
          <aside
            className="workspace-sidebar"
            aria-label="Choose a sample workflow"
          >
            <div className="workspace-title">
              <LayoutGrid size={16} /> My workspace
            </div>
            <div className="workspace-label">WORKFLOWS</div>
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
                  <Workflow size={15} />
                  <span>{item.label}</span>
                  {active === index && <span className="tab-dot" />}
                </button>
              ))}
            </div>
            <div className="workspace-log">
              <Clock3 size={15} />
              <div>
                <strong>{runs}</strong>
                <small>Sample runs</small>
              </div>
            </div>
          </aside>
          <div className="preview-main">
            <div className="preview-toolbar">
              <div>
                <span className="preview-small">VISUAL EDITOR</span>
                <h3>{example.name}</h3>
              </div>
              <div className="toolbar-actions">
                <button
                  className="reset-button"
                  aria-label="Reset sample"
                  title="Reset sample"
                  onClick={() => {
                    setStage(-1)
                    setSelected(0)
                    setShowOutput(false)
                  }}
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  className="run-button"
                  disabled={running}
                  onClick={() => setStage(0)}
                >
                  <Play size={13} fill="currentColor" />
                  {running ? 'Running…' : 'Run sample'}
                </button>
              </div>
            </div>
            <div className="preview-workarea">
              <div className="diagram">
                <div className="canvas-label">
                  <span>
                    <CircleDot size={12} /> Workflow canvas
                  </span>
                  <span>3 steps</span>
                </div>
                {steps.map((step, index) => {
                  const Icon = step.icon
                  const completed = stage > index
                  return (
                    <div className="diagram-group" key={step.type}>
                      {index > 0 && (
                        <div
                          className={'wire ' + (completed ? 'wire-done' : '')}
                        >
                          <ArrowDown size={13} />
                        </div>
                      )}
                      <button
                        className={`diagram-step ${selected === index ? 'step-selected' : ''} ${stage === index ? 'step-running' : ''} ${completed ? 'step-done' : ''}`}
                        onClick={() => {
                          setSelected(index)
                          setShowOutput(false)
                        }}
                        aria-pressed={selected === index}
                        aria-label={'Inspect ' + step.title}
                      >
                        <span className={'node-icon ' + step.color}>
                          <Icon size={20} />
                        </span>
                        <span className="step-copy">
                          <small>{step.type}</small>
                          <strong>{step.title}</strong>
                          <span>{step.subtitle}</span>
                        </span>
                        {completed ? (
                          <CheckCircle2 className="node-check" size={17} />
                        ) : (
                          <CircleDot className="node-indicator" size={15} />
                        )}
                      </button>
                    </div>
                  )
                })}
                <div className="canvas-end">
                  <span />
                  <span>End of workflow</span>
                  <span />
                </div>
              </div>
              <div className="run-inspector">
                <div className="inspector-title">
                  <SlidersHorizontal size={15} /> Step inspector
                </div>
                <div className="inspector-step">
                  <span className={'node-icon ' + current.color}>
                    <SelectedIcon size={20} />
                  </span>
                  <div>
                    <strong>{current.title}</strong>
                    <small>
                      {current.type.toLowerCase()} · Step {selected + 1}
                    </small>
                  </div>
                </div>
                <div className="inspect-detail">
                  <small>Configuration</small>
                  <strong>{current.subtitle}</strong>
                </div>
                <button
                  className="output-toggle"
                  aria-expanded={showOutput}
                  aria-controls="output-preview"
                  onClick={() => setShowOutput(!showOutput)}
                >
                  <Braces size={15} /> Sample payload
                  <ChevronDown size={14} />
                </button>
                <pre id="output-preview" hidden={!showOutput}>
                  {example.payloads[selected]}
                </pre>
                <div className="run-summary">
                  <div className="inspector-title">
                    <Terminal size={14} /> Run activity
                  </div>
                  <div className="inspector-status">
                    <span
                      className={'live-dot ' + (running ? 'pulsing' : '')}
                    />
                    {running
                      ? 'In progress'
                      : stage === 3
                        ? 'Successful'
                        : 'Ready to run'}
                  </div>
                  <div className="inspector-line">
                    <span>Steps passed</span>
                    <strong>{Math.max(0, stage)}/3</strong>
                  </div>
                  <div className="progress-track">
                    <i
                      style={{ width: (Math.max(0, stage) / 3) * 100 + '%' }}
                    />
                  </div>
                  <div className="inspector-line">
                    <span>Duration</span>
                    <strong>{stage === 3 ? example.time : '—'}</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="preview-bottom">
              <span>
                <span className="live-dot" /> Local simulation
              </span>
              <span>No external actions</span>
            </div>
          </div>
        </div>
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
