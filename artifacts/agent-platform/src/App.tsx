import { useEffect, useMemo, useState, type ReactNode } from 'react';
import ThemeToggle from './components/ThemeToggle';
import { clampMoney, clampNumber, formatDuration as formatDurationSafe, formatMoney, sanitizeRuns } from './logic.js';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  Clock3,
  Coins,
  Command,
  FileText,
  Fingerprint,
  Globe2,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Settings2,
  Shield,
  ShieldAlert,
  Sparkles,
  Timer,
  X,
  Zap,
} from 'lucide-react';

type View = 'Overview' | 'Runs' | 'Approvals' | 'Usage' | 'Settings';
type RunStatus = 'Running' | 'Awaiting approval' | 'Completed' | 'Correcting';
type ApprovalState = 'pending' | 'approved' | 'feedback' | 'none';

type Run = {
  id: string;
  title: string;
  status: RunStatus;
  owner: string;
  initials: string;
  elapsed: string;
  cost: string;
  time: string;
  color: string;
  steps: string[];
  runKind?: 'sample' | 'simulation';
  approval?: ApprovalState;
  prompt?: string;
  output?: string;
  feedback?: string;
  stage?: number;
  runtimeSeconds?: number;
  ratePerSecond?: number;
};

const initialRuns: Run[] = [
  {
    id: 'run_8F29',
    title: 'Competitive landscape brief',
    status: 'Awaiting approval',
    owner: 'You',
    initials: 'JD',
    elapsed: '02:41',
    cost: '$0.13',
    time: '2 min ago',
    color: 'lavender',
    steps: ['Planning', 'Web research', 'Reviewing sources', 'Approval required'],
    approval: 'pending',
    runKind: 'sample',
    prompt: 'Prepare a competitive landscape brief and publish the summary to the shared project log.',
    output: 'Sample research synthesis is ready for supervisor review. No external action has been performed.',
    runtimeSeconds: 161,
    ratePerSecond: 0.0008,
  },
  {
    id: 'run_8F24',
    title: 'Summarize Q3 customer interviews',
    status: 'Running',
    owner: 'Maya Chen',
    initials: 'MC',
    elapsed: '01:18',
    cost: '$0.06',
    time: '8 min ago',
    color: 'mint',
    steps: ['Planning', 'Reading notes', 'Evaluating output', 'Reporting'],
    runKind: 'sample',
    runtimeSeconds: 78,
    ratePerSecond: 0.0008,
    output: 'Three recurring themes: faster onboarding, clearer billing explanations, and better in-product guidance. These are illustrative findings from sample interview notes.',
  },
  {
    id: 'run_8F1D',
    title: 'Extract product themes from feedback',
    status: 'Completed',
    owner: 'You',
    initials: 'JD',
    elapsed: '00:54',
    cost: '$0.04',
    time: '21 min ago',
    color: 'peach',
    steps: ['Planning', 'Reading notes', 'Evaluating output', 'Reporting'],
    runKind: 'sample',
    runtimeSeconds: 54,
    ratePerSecond: 0.0008,
    output: 'Sample feedback clusters around setup friction, collaboration, and reporting. This result is fabricated for the demo.',
  },
  {
    id: 'run_8F0A',
    title: 'Prepare weekly research digest',
    status: 'Correcting',
    owner: 'Alex Rivera',
    initials: 'AR',
    elapsed: '03:07',
    cost: '$0.16',
    time: '36 min ago',
    color: 'blue',
    steps: ['Planning', 'Web research', 'Correcting summary', 'Reporting'],
    runKind: 'sample',
    runtimeSeconds: 187,
    ratePerSecond: 0.0008,
    output: 'Example digest: users want consistent research summaries, source links, and a clear next action. No live sources were fetched.',
  },
];

const demoTemplates = [
  { label: 'Summarize feedback', prompt: 'Analyze sample customer feedback and summarize the top product themes with recommended next steps.' },
  { label: 'Analyze CSV', prompt: 'Run a sample Python analysis on fictional weekly signups and report the trend and average growth.' },
  { label: 'Research brief', prompt: 'Compare fictional productivity tools and prepare a competitive landscape brief.' },
  { label: 'Publish summary', prompt: 'Summarize the demo research and publish the result to the shared project markdown log.' },
];

const DEMO_RATE_PER_SECOND = 0.0008;
const DEMO_CREDIT_USD_VALUE = 0.01;
const DEMO_STARTING_CREDITS = 1000;
const workflowSteps = ['Planning', 'Executing tools', 'Evaluating output', 'Correcting', 'Reporting'];

function money(value: number, decimals = 4) {
  return formatMoney(value, decimals);
}

function formatDuration(seconds: number) {
  return formatDurationSafe(seconds);
}

function getRunAmount(run: Run) {
  return clampMoney(clampNumber(run.runtimeSeconds, 0, 36000) * clampNumber(run.ratePerSecond ?? DEMO_RATE_PER_SECOND, 0, 1));
}

function getRunCredits(run: Run) {
  return getRunAmount(run) / DEMO_CREDIT_USD_VALUE;
}

function taskNeedsApproval(prompt: string) {
  return /\b(publish|send|post|write|delete|share|email|external|upload)\b/i.test(prompt);
}

function makeDemoOutput(prompt: string, feedback?: string) {
  const text = prompt.toLowerCase();
  let output = '';
  if (text.includes('csv') || text.includes('python') || text.includes('signups')) {
    output = 'Demo analysis result: 4 fictional weekly signup values (120, 138, 151, 176). Average: 146.25 signups/week. Net change: +46.7% from week 1 to week 4. The sample data is generated locally for this preview.';
  } else if (text.includes('compet') || text.includes('research') || text.includes('compare')) {
    output = 'Demo research brief: Tool North emphasizes collaboration; Tool Orbit emphasizes automation; Tool Field emphasizes reporting. Across this fictional comparison, onboarding and transparent pricing are the clearest differentiators. No websites were visited and these are not factual product claims.';
  } else {
    output = 'Demo synthesis: 1) Reduce first-run setup steps. 2) Make usage and billing explanations easier to find. 3) Add a clear handoff from analysis to the next action. These findings are generated example content, not based on real customer data.';
  }
  if (feedback?.trim()) output += ` Supervisor feedback applied: “${feedback.trim()}”`;
  return output;
}

function readSavedRuns(): Run[] {
  try {
    const saved = localStorage.getItem('relay-demo-runs-v1');
    if (!saved) return initialRuns;
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return initialRuns;
    const clean = sanitizeRuns<Run>(parsed);
    return [...clean, ...initialRuns.filter((sample) => !clean.some((run) => run.id === sample.id))];
  } catch {
    return initialRuns;
  }
}

const navItems: { name: View; icon: typeof Activity; count?: string }[] = [
  { name: 'Overview', icon: Layers3 },
  { name: 'Runs', icon: Activity },
  { name: 'Approvals', icon: Shield, count: '1' },
  { name: 'Usage', icon: Coins },
  { name: 'Settings', icon: Settings2 },
];

function StatusBadge({ status }: { status: RunStatus }) {
  const classes: Record<RunStatus, string> = {
    Running: 'status-running',
    'Awaiting approval': 'status-awaiting',
    Completed: 'status-completed',
    Correcting: 'status-correcting',
  };
  return (
    <span className={`status-badge ${classes[status]}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
}

function DemoTag() {
  return <span className="demo-tag"><span className="demo-dot" />Sample data</span>;
}

function Header({
  activeView,
  onNewRun,
  onSearch,
  onNotify,
}: {
  activeView: View;
  onNewRun: () => void;
  onSearch: (value: string) => void;
  onNotify: () => void;
}) {
  return (
    <header className="topbar">
      <div className="crumbs">
        <span>Workspace</span><ChevronRight size={14} /><strong>{activeView}</strong>
      </div>
      <div className="topbar-actions">
        <label className="searchbox">
          <Search size={15} />
          <input aria-label="Search runs" placeholder="Search anything..." onChange={(event) => onSearch(event.target.value)} />
          <kbd><Command size={11} /> K</kbd>
        </label>
        <ThemeToggle />
        <button className="icon-button notification-button" aria-label="Notifications" onClick={onNotify}><Bell size={17} /><i /></button>
        <button className="primary-button top-new-run" onClick={onNewRun}><Plus size={16} /> New run</button>
        <button className="avatar avatar-header" aria-label="Open profile">JD</button>
      </div>
    </header>
  );
}

function Sidebar({ activeView, onNavigate, pendingCount }: { activeView: View; onNavigate: (view: View) => void; pendingCount: number }) {
  return (
    <aside className="sidebar">
      <div className="brand-row">
        <div className="brand-mark" role="img" aria-label="Autonomous Agent Hub"><Sparkles size={19} strokeWidth={2.2} /></div>
        <div className="brand-name" aria-hidden="true">
          <span className="brand-name-primary">Autonomous</span>
          <span className="brand-name-accent">Agent Hub</span>
        </div>
        <button className="workspace-switch" aria-label="Switch workspace"><ChevronDown size={15} /></button>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navItems.map(({ name, icon: Icon, count }) => (
          <button
            key={name}
            className={`nav-link ${activeView === name ? 'nav-link-active' : ''}`}
            onClick={() => onNavigate(name)}
          >
            <Icon size={17} strokeWidth={1.8} />
            <span>{name}</span>
            {count && pendingCount > 0 && <span className="nav-count">{pendingCount}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-spacer" />
      <div className="sidebar-connect-card">
        <div className="connect-card-icon"><Zap size={15} /></div>
        <div className="connect-card-title">Almost ready</div>
        <p>Connect Claude and Stripe to enable live agent runs.</p>
        <div className="connect-progress"><span /></div>
        <div className="connect-progress-meta"><span>Setup progress</span><b>0 / 2</b></div>
        <button onClick={() => onNavigate('Settings')} className="connect-link">View setup <ArrowRight size={13} /></button>
      </div>
      <div className="profile-row">
        <div className="avatar avatar-sidebar">JD</div>
        <div className="profile-copy"><strong>Jordan Davis</strong><span>Free workspace</span></div>
        <button className="more-button" aria-label="More profile options"><MoreHorizontal size={18} /></button>
      </div>
    </aside>
  );
}

function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function IntegrationNotice({ onSettings, onDismiss }: { onSettings: () => void; onDismiss: () => void }) {
  return (
    <div className="integration-notice">
      <div className="notice-symbol"><CircleAlert size={18} /></div>
      <div className="notice-content">
        <strong>Live services are not connected</strong>
        <span>Local demo tasks are available. Claude execution and Stripe billing remain disabled in this preview.</span>
      </div>
      <button className="notice-action" onClick={onSettings}>Review setup <ArrowRight size={14} /></button>
      <button className="notice-close" aria-label="Dismiss notice" onClick={onDismiss}><X size={15} /></button>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  trend,
  color,
  footnote,
}: {
  icon: typeof Activity;
  label: string;
  value: string;
  trend?: string;
  color: string;
  footnote: string;
}) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <div className={`metric-icon ${color}`}><Icon size={17} /></div>
        {trend && <span className="metric-trend"><ArrowUpRight size={13} />{trend}</span>}
        {!trend && <span className="metric-period">Today</span>}
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-footnote">{footnote}</div>
    </div>
  );
}

function PipelinePanel({ run }: { run?: Run }) {
  const activeStage = run?.stage ?? (run?.status === 'Awaiting approval' ? 3 : run?.status === 'Completed' ? 4 : 2);
  const stages = [
    { title: 'Planning', icon: Sparkles },
    { title: 'Tool execution', icon: Globe2 },
    { title: 'Evaluation', icon: Fingerprint },
    { title: 'Correction', icon: Settings2 },
    { title: 'Reporting', icon: FileText },
  ];
  const steps = stages.map((step, index) => ({
    ...step,
    state: index < activeStage ? 'done' : index === activeStage ? 'active' : 'next',
  }));
  return (
    <section className="panel pipeline-panel">
      <div className="panel-heading">
        <div><h2>Agent workflow</h2><p>Resilient, multi-step execution lifecycle</p></div>
        <span className="live-state"><i /> {run ? 'Demo run' : 'Sample workflow'}</span>
      </div>
      <div className="pipeline-track">
        {steps.map(({ title, state, icon: Icon }, index) => (
          <div className={`pipeline-step pipeline-${state}`} key={title}>
            <div className="pipeline-connector before">{index > 0 && <span />}</div>
            <div className="pipeline-node">
              {state === 'done' ? <Check size={13} /> : <Icon size={14} />}
            </div>
            <div className="pipeline-connector after">{index < steps.length - 1 && <span />}</div>
            <span className="pipeline-title">{title}</span>
            <small>{state === 'done' ? 'Complete' : state === 'active' ? run?.status === 'Awaiting approval' && index === 3 ? 'Approval gate' : 'In progress' : 'Up next'}</small>
          </div>
        ))}
      </div>
      <div className="pipeline-footer">
        <span><span className="pulse-dot" /> {run ? `${run.id} · ${run.status}` : 'Demo lifecycle · simulated locally'}</span>
        <span>Human review interrupts before external actions</span>
      </div>
    </section>
  );
}

function RunRow({ run, onClick }: { run: Run; onClick: () => void }) {
  return (
    <button className="run-row" onClick={onClick}>
      <div className={`run-symbol run-symbol-${run.color}`}><Sparkles size={15} /></div>
      <div className="run-main">
        <strong>{run.title}</strong>
        <span>{run.id} <i /> {run.owner} <i /> {run.time}</span>
      </div>
      <StatusBadge status={run.status} />
      <div className="run-elapsed"><Clock3 size={13} />{run.elapsed}</div>
      <div className="run-cost">{run.cost}</div>
      <ChevronRight className="run-chevron" size={16} />
    </button>
  );
}

function RecentRuns({
  runs,
  onSelect,
  onViewAll,
}: {
  runs: Run[];
  onSelect: (run: Run) => void;
  onViewAll: () => void;
}) {
  return (
    <section className="panel recent-panel">
      <div className="panel-heading">
        <div><h2>Recent runs <DemoTag /></h2><p>Latest agent activity across your workspace</p></div>
        <button className="text-action" onClick={onViewAll}>View all <ArrowRight size={14} /></button>
      </div>
      <div className="run-list">
        {runs.slice(0, 4).map((run) => <RunRow key={run.id} run={run} onClick={() => onSelect(run)} />)}
      </div>
      <div className="panel-bottom-note"><LockKeyhole size={13} /> Demo runs are saved in this browser only · no live agent connection</div>
    </section>
  );
}

function ApprovalCard({
  status,
  run,
  onApprove,
  onFeedback,
}: {
  status: ApprovalState;
  run?: Run;
  onApprove: (runId?: string) => void;
  onFeedback: (runId?: string) => void;
}) {
  const title = run?.title ?? 'Publish research summary';
  const action = run?.prompt?.match(/\b(publish|send|post|write|delete|share|email|upload)\b/i)?.[0] ?? 'publish';
  return (
    <section className={`approval-card ${status !== 'pending' ? 'approval-card-resolved' : ''}`}>
      <div className="approval-card-top">
        <div className="approval-icon"><ShieldAlert size={17} /></div>
        <span className="approval-label">{status === 'pending' ? 'NEEDS YOUR REVIEW' : 'PREVIEW ACTION RECORDED'}</span>
        <span className="approval-time">{run?.time ?? '2 min ago'}</span>
      </div>
      <h3>{title}</h3>
      <p className="approval-description">The demo agent is paused before it would {action} content. Review the proposed output, then approve or provide feedback.</p>
      <div className="approval-action-detail">
        <div className="action-detail-icon"><FileText size={16} /></div>
        <div><span>PROPOSED ACTION</span><strong>{run?.prompt ?? 'Write to project markdown log'}</strong></div>
        <span className="risk-pill"><span />External</span>
      </div>
      {status === 'pending' ? (
        <>
          <div className="approval-progress"><span>Paused at approval gate</span><b>4 of 5 steps</b></div>
          {run?.output && <div className="approval-proposed-output"><strong>Proposed result</strong><p>{run.output}</p><small>Generated sample only · no external action will occur</small></div>}
          {run?.feedback && <div className="approval-feedback-note"><strong>Feedback applied</strong><span>{run.feedback}</span></div>}
          <div className="approval-buttons">
            <button className="approve-button" onClick={() => onApprove()}><Check size={15} /> Approve demo</button>
            <button className="feedback-button" onClick={() => onFeedback()}><MessageSquareText size={15} /> Provide feedback</button>
          </div>
          <div className="approval-disclaimer"><LockKeyhole size={12} /> Preview only — no external action will be performed</div>
        </>
      ) : (
        <div className="approval-resolved-message">
          <CheckCircle2 size={16} />
          {status === 'approved' ? 'Demo approval recorded. The simulated run will continue; no external action occurs.' : status === 'feedback' ? 'Demo feedback recorded. The simulated agent will revise the draft and request review again.' : 'No approval is pending.'}
        </div>
      )}
    </section>
  );
}

function ActivityPanel({ runs }: { runs: Run[] }) {
  const currentActivity = runs.slice(0, 3).map((run) => {
    if (run.status === 'Awaiting approval') return { icon: ShieldAlert, tone: 'warning', title: 'Approval requested', detail: run.title, time: run.time };
    if (run.status === 'Completed') return { icon: CheckCircle2, tone: 'success', title: 'Run completed', detail: run.title, time: run.time };
    if (run.status === 'Correcting') return { icon: Settings2, tone: 'info', title: 'Correction in progress', detail: run.title, time: run.time };
    return { icon: Activity, tone: 'info', title: run.runKind === 'simulation' ? 'Demo run started' : 'Run in progress', detail: run.title, time: run.time };
  });
  return (
    <section className="panel activity-panel">
      <div className="panel-heading">
        <div><h2>Activity <DemoTag /></h2><p>Workspace events</p></div>
        <button className="icon-button plain-button" aria-label="More activity options"><MoreHorizontal size={18} /></button>
      </div>
      <div className="activity-list">
        {currentActivity.map(({ icon: Icon, tone, title, detail, time }, index) => (
          <div className="activity-item" key={title}>
            <div className={`activity-icon activity-${tone}`}><Icon size={15} /></div>
            <div className="activity-copy"><strong>{title}</strong><span>{detail}</span><small>{index === 0 ? 'Most recent · ' : ''}{time}</small></div>
          </div>
        ))}
      </div>
      <div className="activity-link">Latest run state changes <ArrowRight size={13} /></div>
    </section>
  );
}

function Overview({
  runs,
  approvalRun,
  activeRun,
  showIntegrationNotice,
  onSettings,
  onDismissNotice,
  onNewRun,
  onApprove,
  onFeedback,
  onSelectRun,
  onViewAll,
}: {
  runs: Run[];
  approvalRun?: Run;
  activeRun?: Run;
  showIntegrationNotice: boolean;
  onSettings: () => void;
  onDismissNotice: () => void;
  onNewRun: () => void;
  onApprove: () => void;
  onFeedback: () => void;
  onSelectRun: (run: Run) => void;
  onViewAll: () => void;
}) {
  return (
    <main className="main-content">
      {showIntegrationNotice && <IntegrationNotice onSettings={onSettings} onDismiss={onDismissNotice} />}
      <PageHeading
        eyebrow="WEDNESDAY, NOVEMBER 4"
        title="Good morning, Jordan"
        description="Here's what's happening across your agent workspace."
        action={<button className="primary-button page-new-run" onClick={onNewRun}><Plus size={16} /> Create a task</button>}
      />
      <div className="metric-grid">
        <MetricCard icon={Activity} label="Active runs" value={String(runs.filter((run) => run.status === 'Running' || run.status === 'Correcting').length)} color="metric-violet" footnote="Demo runs in progress" />
        <MetricCard icon={ShieldAlert} label="Needs approval" value={String(runs.filter((run) => run.approval === 'pending').length)} color="metric-amber" footnote="Waiting on your review" />
        <MetricCard icon={CheckCircle2} label="Completed today" value={String(12 + runs.filter((run) => run.runKind === 'simulation' && run.status === 'Completed').length)} color="metric-green" footnote="Includes simulated demo runs" />
        <MetricCard icon={Coins} label="Usage today" value={money(0.39 + runs.filter((run) => run.runKind === 'simulation').reduce((sum, run) => sum + getRunAmount(run), 0), 4)} color="metric-blue" footnote="Sample + simulated usage" />
      </div>
      <div className="demo-data-banner"><CircleAlert size={14} /><span>Demo mode: sample records plus locally simulated runs. No API calls, external actions, or payments.</span><DemoTag /></div>
      <PipelinePanel run={activeRun} />
      <div className="dashboard-lower">
        <RecentRuns runs={runs} onSelect={onSelectRun} onViewAll={onViewAll} />
        <div className="dashboard-right">
          <ApprovalCard status={approvalRun?.approval ?? 'none'} run={approvalRun} onApprove={onApprove} onFeedback={onFeedback} />
          <ActivityPanel runs={runs} />
        </div>
      </div>
    </main>
  );
}

function RunsPage({ runs, search, onSelect, onNewRun }: { runs: Run[]; search: string; onSelect: (run: Run) => void; onNewRun: () => void }) {
  const [filter, setFilter] = useState('All runs');
  const filteredRuns = runs.filter((run) => {
    const matchesSearch = `${run.title} ${run.id} ${run.owner}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All runs' || run.status === filter;
    return matchesSearch && matchesFilter;
  });
  return (
    <main className="main-content">
      <div className="page-heading-row">
        <PageHeading eyebrow="WORKSPACE" title="Runs" description="Inspect task runs and follow each agent state transition." action={<button className="primary-button" onClick={onNewRun}><Plus size={16} /> New run</button>} />
      </div>
      <div className="demo-data-banner"><CircleAlert size={14} /><span>Seeded sample records and your interactive local demo runs. No live tools are connected.</span><DemoTag /></div>
      <section className="panel runs-page-panel">
        <div className="runs-toolbar">
          <div className="filter-tabs">
            {['All runs', 'Running', 'Awaiting approval', 'Completed'].map((option) => (
              <button key={option} className={filter === option ? 'filter-tab active' : 'filter-tab'} onClick={() => setFilter(option)}>{option}</button>
            ))}
          </div>
          <div className="table-tools"><button className="soft-button"><Search size={14} /> Search</button><button className="soft-button"><ChevronDown size={14} /> Last 7 days</button></div>
        </div>
        <div className="runs-table-head"><span>RUN</span><span>STATUS</span><span>DURATION</span><span>USAGE</span><span /></div>
        <div className="run-list">
          {filteredRuns.length ? filteredRuns.map((run) => <RunRow key={run.id} run={run} onClick={() => onSelect(run)} />) : <div className="empty-state"><Search size={20} /><strong>No matching runs</strong><span>Try a different search or status filter.</span></div>}
        </div>
        <div className="panel-bottom-note"><LockKeyhole size={13} /> Sample data only · usage amounts are illustrative</div>
      </section>
    </main>
  );
}

function ApprovalsPage({ runs, onApprove, onFeedback }: { runs: Run[]; onApprove: (runId: string) => void; onFeedback: (runId: string) => void }) {
  const pending = runs.filter((run) => run.approval === 'pending');
  const [selectedId, setSelectedId] = useState<string | undefined>(pending[0]?.id);
  const selected = pending.find((run) => run.id === selectedId) ?? pending[0];
  return (
    <main className="main-content">
      <PageHeading eyebrow="SUPERVISION" title="Approvals" description="Review external actions before an agent is allowed to proceed." />
      <div className="approval-safety-note"><Shield size={16} /><span><strong>Human review is required.</strong> In this demo, approval resumes only the local simulation. No external action is performed.</span></div>
      <div className="approval-layout">
        <section className="panel approval-queue-panel">
          <div className="panel-heading"><div><h2>Approval queue <DemoTag /></h2><p>Sample and simulated requests</p></div><span className="queue-count">{pending.length} pending</span></div>
          {pending.length ? pending.map((run) => (
            <button className={`approval-queue-item ${selected?.id === run.id ? 'selected' : ''}`} key={run.id} onClick={() => setSelectedId(run.id)}>
              <div className="queue-leading"><ShieldAlert size={16} /></div>
              <div className="queue-copy"><strong>{run.title}</strong><span>{run.id} · {run.runKind === 'simulation' ? 'Interactive demo' : 'Seeded sample'}</span><small>Action requires review</small></div>
              <ChevronRight size={16} />
            </button>
          )) : (
            <div className="queue-empty"><CheckCircle2 size={19} /><strong>Approval queue is clear</strong><span>Start a demo task with “publish”, “send” or “write” to create an approval.</span></div>
          )}
        </section>
        <div className="approval-detail-column">
          {selected ? <ApprovalCard status="pending" run={selected} onApprove={() => onApprove(selected.id)} onFeedback={() => onFeedback(selected.id)} /> : (
            <div className="panel empty-state approval-empty-detail"><Shield size={21} /><strong>Select a pending request</strong><span>Approval requests from your demo runs will appear here.</span></div>
          )}
          {selected && <section className="panel approval-run-context">
            <div className="panel-heading"><div><h2>Run context</h2><p>Details available for review</p></div></div>
            <div className="context-task"><div className="context-task-icon"><Sparkles size={15} /></div><div><span>TASK</span><strong>{selected.title}</strong></div></div>
            <div className="context-grid"><div><span>REQUESTED BY</span><strong>Autonomous Agent Hub demo agent</strong></div><div><span>RISK LEVEL</span><strong className="text-amber"><CircleAlert size={13} /> External action</strong></div></div>
            <div className="context-log"><span>AGENT NOTE</span><p>{selected.prompt}</p></div>
          </section>}
        </div>
      </div>
    </main>
  );
}

function UsagePage({ runs, onSettings, onExport }: { runs: Run[]; onSettings: () => void; onExport: () => void }) {
  const entries = [
    ['Competitive landscape brief', '02:41', '$0.13', 'Awaiting approval'],
    ['Summarize Q3 customer interviews', '01:18', '$0.06', 'Running'],
    ['Extract product themes from feedback', '00:54', '$0.04', 'Completed'],
    ['Prepare weekly research digest', '03:07', '$0.16', 'Correcting'],
  ];
  const interactiveRuns = runs.filter((run) => run.runKind === 'simulation' && run.runtimeSeconds !== undefined);
  const interactiveUsage = interactiveRuns.reduce((sum, run) => sum + getRunAmount(run), 0);
  const interactiveRuntime = interactiveRuns.reduce((sum, run) => sum + (run.runtimeSeconds ?? 0), 0);
  const meteredRuns = runs.filter((run) => run.runtimeSeconds !== undefined);
  const settledCredits = interactiveRuns.filter((run) => run.status === 'Completed' || run.status === 'Awaiting approval').reduce((sum, run) => sum + getRunCredits(run), 0);
  const demoCreditsRemaining = clampNumber(DEMO_STARTING_CREDITS - settledCredits, 0, DEMO_STARTING_CREDITS);
  const monthlyTotal = 8.42 + interactiveUsage;
  const formatRuntime = (seconds: number) => formatDurationSafe(seconds);
  return (
    <main className="main-content">
      <PageHeading eyebrow="BILLING" title="Usage & billing" description="Track estimated execution time and understand how usage is calculated." action={<button className="soft-button"><ChevronDown size={14} /> This month</button>} />
      <div className="demo-data-banner"><CircleAlert size={14} /><span>All values are simulated. The rate below is for this demo only; no Stripe request or charge is made.</span><DemoTag /></div>
          <div className="usage-summary-grid">
        <div className="metric-card usage-total"><div className="metric-top"><div className="metric-icon metric-blue"><Coins size={17} /></div><span className="metric-period">This month</span></div><div className="metric-label">Estimated usage</div><div className="metric-value">{money(monthlyTotal, 4)}</div><div className="metric-footnote">$8.42 sample baseline + simulated runs</div></div>
        <div className="metric-card"><div className="metric-top"><div className="metric-icon metric-violet"><Timer size={17} /></div><span className="metric-period">This month</span></div><div className="metric-label">Agent runtime</div><div className="metric-value">{Math.floor((8040 + interactiveRuntime) / 3600)}h {Math.floor(((8040 + interactiveRuntime) % 3600) / 60)}m</div><div className="metric-footnote">Sample baseline + simulated runtime</div></div>
        <div className="metric-card"><div className="metric-top"><div className="metric-icon metric-green"><Activity size={17} /></div><span className="metric-period">This month</span></div><div className="metric-label">Billable runs</div><div className="metric-value">{84 + interactiveRuns.length}</div><div className="metric-footnote">Sample baseline + demo runs</div></div>
        <div className="metric-card"><div className="metric-top"><div className="metric-icon metric-amber"><Coins size={17} /></div><span className="metric-period">Demo wallet</span></div><div className="metric-label">Credits remaining</div><div className="metric-value">{demoCreditsRemaining.toFixed(2)}</div><div className="metric-footnote">From {DEMO_STARTING_CREDITS.toFixed(2)} fake preview credits</div></div>
      </div>
      <div className="usage-content-grid">
        <section className="panel usage-chart-panel">
          <div className="panel-heading"><div><h2>Daily usage <DemoTag /></h2><p>Sample history plus locally simulated tasks</p></div><span className="chart-total">{money(monthlyTotal, 4)}</span></div>
          <div className="chart-area">
            <div className="chart-y-labels"><span>$2.00</span><span>$1.50</span><span>$1.00</span><span>$0.50</span><span>$0.00</span></div>
            <div className="chart-plot">
              <div className="chart-gridline" /><div className="chart-gridline" /><div className="chart-gridline" /><div className="chart-gridline" />
              <div className="bars">
                {[28, 42, 33, 56, 39, 67, 45, 52, 35, 73, 48, 60, 43, 82, 57, 68, 47, 74, 61, 90, 55, 77, 64, 86, 69, 48, 74, 92].map((height, index) => (
                  <div className={`chart-bar ${index === 19 || index === 27 && interactiveUsage > 0 ? 'chart-bar-highlight' : ''}`} style={{ height: `${Math.min(100, height + (index === 27 ? Math.min(8, interactiveUsage * 100) : 0))}%` }} key={index} title={index === 27 && interactiveUsage > 0 ? `Latest sample day includes ${money(interactiveUsage, 4)} of simulated usage` : `Sample day ${index + 1}`} />
                ))}
              </div>
              <div className="chart-x-labels"><span>Oct 1</span><span>Oct 7</span><span>Oct 14</span><span>Oct 21</span><span>Oct 28</span></div>
            </div>
          </div>
          <div className="chart-legend"><span><i /> Runtime usage · demo only</span><span>Illustrative sample distribution</span></div>
        </section>
        <section className="panel billing-setup-panel">
          <div className="billing-setup-icon"><Coins size={17} /></div>
          <div className="billing-setup-label">BILLING SETUP</div>
          <h2>Connect Stripe to enable billing</h2>
          <p>Usage-based charges require a connected Stripe account. No payments are active in this preview.</p>
          <div className="billing-status-row"><span className="status-dot status-dot-off" />Stripe not connected</div>
          <button className="soft-button full-width" onClick={onSettings}>Review billing setup <ArrowRight size={14} /></button>
        </section>
      </div>
      <section className="panel usage-table-panel">
        <div className="panel-heading"><div><h2>Recent usage <DemoTag /></h2><p>Sample records and current demo runs</p></div><button className="text-action" onClick={onExport}>Export CSV <ArrowDownRight size={14} /></button></div>
        <div className="usage-table-head"><span>RUN</span><span>RUNTIME</span><span>ESTIMATED USAGE</span><span>STATUS</span></div>
        {entries.map(([name, runtime, amount, state]) => <div className="usage-row" key={name}><div className="usage-run-name"><div className="run-symbol run-symbol-lavender"><Sparkles size={14} /></div><strong>{name}</strong></div><span>{runtime}</span><strong>{amount}</strong><span className={`usage-state usage-state-${state.toLowerCase().replace(' ', '-')}`}>{state}</span></div>)}
        {interactiveRuns.map((run) => <div className="usage-row" key={run.id}><div className="usage-run-name"><div className="run-symbol run-symbol-mint"><Sparkles size={14} /></div><strong>{run.title}<small className="ledger-id"> {run.id} · demo</small></strong></div><span>{formatRuntime(run.runtimeSeconds ?? 0)}</span><strong>{money(getRunAmount(run), 4)}</strong><span className={`usage-state usage-state-${run.status.toLowerCase().replace(' ', '-')}`}>{run.status}</span></div>)}
      </section>
      <section className="panel metering-panel">
        <div className="panel-heading"><div><h2>Demo metering breakdown <DemoTag /></h2><p>Every interactive run is calculated from its simulated runtime.</p></div><span className="metering-state">Stripe disconnected</span></div>
        <div className="metering-equation"><span>Simulated rate</span><strong>{money(DEMO_RATE_PER_SECOND, 4)} / second</strong><i>×</i><span>Runtime seconds</span><i>=</i><strong>USD usage</strong><span>Credits = USD ÷ {money(DEMO_CREDIT_USD_VALUE, 2)}</span></div>
        {meteredRuns.length ? <div className="ledger-list">{meteredRuns.map((run) => {
          const isDemo = run.runKind === 'simulation';
          const isMetered = isDemo && (run.status === 'Completed' || run.status === 'Awaiting approval');
          return <div className="ledger-row" key={run.id}><div><strong>{run.title}</strong><small>{run.id} · {isDemo ? `sim_inv_${run.id} · local demo ref` : 'seeded sample ref · no Stripe object'}</small></div><span data-label="Runtime">{run.runtimeSeconds} sec</span><span data-label="Rate">{money(run.ratePerSecond ?? DEMO_RATE_PER_SECOND, 4)}/sec</span><strong data-label="Estimated usage">{money(getRunAmount(run), 4)} · {getRunCredits(run).toFixed(2)} cr</strong><span className="ledger-state" data-label="Billing state">{isDemo ? isMetered ? 'Metered preview' : 'Estimate only' : 'Seeded sample'}</span></div>;
        })}</div> : <div className="ledger-empty">Start a demo task to add a per-run metering record here.</div>}
        <div className="metering-footnote"><LockKeyhole size={13} />No Stripe customer, invoice, payment intent, credit wallet, or charge exists. Demo invoice references are local labels only.</div>
        <div className="demo-event-trail"><strong>Simulated billing lifecycle</strong><span>run completed / approval gate</span><ArrowRight size={13} /><span>usage metered</span><ArrowRight size={13} /><span>invoice previewed</span><ArrowRight size={13} /><span className="event-not-sent">payment not sent</span></div>
      </section>
    </main>
  );
}

function SettingsPage({ onShowNotice, onResetDemo }: { onShowNotice: (message: string) => void; onResetDemo: () => void }) {
  return (
    <main className="main-content">
      <PageHeading eyebrow="WORKSPACE" title="Settings" description="Configure model access, tools, safety rules and billing connections." action={<button className="soft-button" onClick={onResetDemo}>Reset demo data</button>} />
      <div className="demo-data-banner"><CircleAlert size={14} /><span>Live execution and payments are unavailable until connections are configured.</span><DemoTag /></div>
      <div className="settings-layout">
        <section className="settings-main">
          <section className="panel settings-panel">
            <div className="settings-section-heading"><div className="settings-section-icon purple"><Sparkles size={17} /></div><div><h2>AI model</h2><p>Model access for planning, tool selection and evaluation.</p></div><span className="connection-pill disconnected"><i />Not connected</span></div>
            <div className="integration-row">
              <div className="provider-logo anthropic-logo">A</div>
              <div className="integration-copy"><strong>Anthropic Claude</strong><span>Bring your own Anthropic API key to enable live runs.</span></div>
              <button className="soft-button" onClick={() => onShowNotice('Claude is not connected. Add ANTHROPIC_API_KEY securely in Replit Secrets to enable live agent runs.')}>Setup instructions <ArrowRight size={14} /></button>
            </div>
            <div className="settings-divider" />
            <div className="model-preference-row"><div><strong>Preferred model</strong><span>Selection applies after a model connection is active.</span></div><button className="select-like" disabled>Claude Sonnet <ChevronDown size={14} /></button></div>
          </section>
          <section className="panel settings-panel">
            <div className="settings-section-heading"><div className="settings-section-icon blue"><Layers3 size={17} /></div><div><h2>Agent tools</h2><p>Tools are restricted to a controlled workspace.</p></div><span className="setup-count">0 of 3 ready</span></div>
            <div className="tool-list">
              <div className="tool-row"><div className="tool-icon tool-globe"><Globe2 size={16} /></div><div className="tool-copy"><strong>Web research</strong><span>Fetch and extract public web pages with domain and timeout limits.</span></div><span className="tool-state">Unavailable</span></div>
              <div className="tool-row"><div className="tool-icon tool-terminal"><Command size={16} /></div><div className="tool-copy"><strong>Python analysis</strong><span>Restricted, resource-limited data analysis with network access disabled.</span></div><span className="tool-state">Unavailable</span></div>
              <div className="tool-row"><div className="tool-icon tool-file"><FileText size={16} /></div><div className="tool-copy"><strong>Markdown logs</strong><span>Read and write only within the agent's workspace directory.</span></div><span className="tool-state">Unavailable</span></div>
            </div>
          </section>
          <section className="panel settings-panel">
            <div className="settings-section-heading"><div className="settings-section-icon green"><Shield size={17} /></div><div><h2>Safety & approvals</h2><p>High-risk and external actions require a human decision.</p></div><span className="connection-pill enabled"><Check size={12} />Policy preview</span></div>
            <div className="policy-list">
              <div className="policy-row"><div><strong>Require approval for external actions</strong><span>Agent waits until an authorized reviewer approves or provides feedback.</span></div><span className="toggle-preview on"><i /></span></div>
              <div className="policy-row"><div><strong>Block network access in Python tool</strong><span>Data analysis runs without outgoing network requests.</span></div><span className="toggle-preview on"><i /></span></div>
              <div className="policy-row"><div><strong>Restrict markdown paths</strong><span>Only allow reads and writes within the task workspace.</span></div><span className="toggle-preview on"><i /></span></div>
            </div>
          </section>
        </section>
        <aside className="settings-aside">
          <section className="panel stripe-settings-card">
            <div className="stripe-top"><div className="stripe-symbol">S</div><span className="connection-pill disconnected"><i />Not connected</span></div>
            <div className="billing-setup-label">BILLING PROVIDER</div>
            <h2>Stripe</h2>
            <p>Track metered runtime usage and charge through a connected Stripe account.</p>
            <div className="stripe-features"><span><Check size={13} />Usage ledger</span><span><Check size={13} />Fractional runtime metering</span><span><Check size={13} />Payment history</span></div>
            <button className="soft-button full-width" onClick={() => onShowNotice('Stripe is not connected. No billing or charges are active.')}>Connection unavailable <LockKeyhole size={13} /></button>
          </section>
          <section className="panel guardrails-card">
            <div className="guardrails-heading"><ShieldAlert size={16} /><strong>Execution guardrails</strong></div>
            <p>Suggested controls for a live deployment.</p>
            <div className="guardrail-stat"><span>Max run time</span><strong>10 minutes</strong></div>
            <div className="guardrail-stat"><span>Python network access</span><strong>Disabled</strong></div>
            <div className="guardrail-stat"><span>External actions</span><strong>Approval required</strong></div>
            <div className="guardrail-warning"><LockKeyhole size={12} /> Preview policy only — enforcement requires the backend service</div>
          </section>
        </aside>
      </div>
    </main>
  );
}

function RunDetailDrawer({ run, onClose }: { run: Run; onClose: () => void }) {
  const completedSteps = run.status === 'Completed' ? workflowSteps.length : Math.max(0, run.stage ?? (run.status === 'Awaiting approval' ? 3 : 1));
  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside className="run-drawer" onClick={(event) => event.stopPropagation()} aria-label="Run details">
        <div className="drawer-header"><div><span className="eyebrow">{run.runKind === 'simulation' ? 'INTERACTIVE DEMO' : 'SAMPLE RUN'} · {run.id}</span><button className="drawer-close" onClick={onClose} aria-label="Close run details"><X size={18} /></button></div><h2>{run.title}</h2><StatusBadge status={run.status} /></div>
        <div className="drawer-metrics"><div><span>Duration</span><strong>{run.elapsed}</strong></div><div><span>Est. usage</span><strong>{run.cost}</strong></div></div>
        <div className="drawer-section-title">Workflow timeline <DemoTag /></div>
        <div className="timeline">
          {workflowSteps.map((step, index) => {
            const isApproval = run.status === 'Awaiting approval' && index === 3;
            const isDone = index < completedSteps && !isApproval;
            const isCurrent = isApproval || (run.status !== 'Completed' && index === completedSteps);
            const event = isApproval ? 'Paused · supervisor decision required' : isDone ? 'Complete · simulated event' : isCurrent ? 'In progress · simulated state' : 'Queued';
            return <div className={`timeline-item ${isDone ? 'timeline-done' : ''} ${isCurrent ? 'timeline-current' : ''}`} key={step}><div className="timeline-node">{isDone ? <Check size={11} /> : <span />}</div><div><strong>{step}</strong><span>{event}</span></div></div>;
          })}
        </div>
        {run.prompt && <div className="run-result-card"><span className="result-label">TASK PROMPT</span><p>{run.prompt}</p></div>}
        {run.output && <div className="run-result-card"><span className="result-label">DEMO RESULT</span><p>{run.output}</p></div>}
        {run.feedback && <div className="run-result-card feedback-result"><span className="result-label">SUPERVISOR FEEDBACK</span><p>{run.feedback}</p></div>}
        <div className="drawer-disclaimer"><CircleAlert size={15} />Simulation only: no Claude call, tool execution, file change, external action, or payment occurred.</div>
        <button className="soft-button full-width" onClick={onClose}>Close details</button>
      </aside>
    </div>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()}>
        <div className="modal-heading"><div><span className="modal-kicker">PREVIEW MODE</span><h2>{title}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={18} /></button></div>
        {children}
      </section>
    </div>
  );
}

function App() {
  const [activeView, setActiveView] = useState<View>('Overview');
  const [runs, setRuns] = useState<Run[]>(readSavedRuns);
  const [search, setSearch] = useState('');
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [draft, setDraft] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackRunId, setFeedbackRunId] = useState<string | undefined>();
  const [notice, setNotice] = useState('');
  const [showIntegrationNotice, setShowIntegrationNotice] = useState(true);

  useEffect(() => {
    localStorage.setItem('relay-demo-runs-v1', JSON.stringify(runs));
  }, [runs]);

  useEffect(() => {
    if (!runs.some((run) => run.runKind === 'simulation' && (run.status === 'Running' || run.status === 'Correcting'))) return;
    const timer = window.setInterval(() => {
      setRuns((currentRuns) => currentRuns.map((run) => {
        if (run.runKind !== 'simulation' || (run.status !== 'Running' && run.status !== 'Correcting')) return run;
        const nextStage = (run.stage ?? 0) + 1;
        if (nextStage >= 4 && taskNeedsApproval(run.prompt ?? '') && run.approval !== 'approved') {
          return { ...run, status: 'Awaiting approval', approval: 'pending', stage: 3, steps: workflowSteps, output: makeDemoOutput(run.prompt ?? run.title, run.feedback) };
        }
        if (nextStage >= 5) {
          return { ...run, status: 'Completed', approval: run.approval ?? 'none', stage: 5, steps: workflowSteps, output: makeDemoOutput(run.prompt ?? run.title, run.feedback) };
        }
        return { ...run, status: nextStage >= 3 ? 'Correcting' : 'Running', stage: nextStage, steps: workflowSteps };
      }));
    }, 850);
    return () => window.clearInterval(timer);
  }, [runs]);

  const filteredRuns = useMemo(() => runs.filter((run) =>
    `${run.title} ${run.id} ${run.owner}`.toLowerCase().includes(search.toLowerCase()),
  ), [runs, search]);

  const pendingApprovals = runs.filter((run) => run.approval === 'pending');
  const approvalRun = pendingApprovals[0];
  const activeRun = runs.find((run) => run.runKind === 'simulation' && (run.status === 'Running' || run.status === 'Correcting' || run.status === 'Awaiting approval')) ?? runs.find((run) => run.status === 'Running' || run.status === 'Correcting');
  const selectedRunCurrent = selectedRun ? runs.find((run) => run.id === selectedRun.id) ?? selectedRun : null;

  const handleFeedback = (runId?: string) => {
    setFeedbackRunId(runId ?? approvalRun?.id);
    setShowFeedback(true);
  };
  const saveFeedback = () => {
    const targetId = feedbackRunId ?? approvalRun?.id;
    if (!targetId) return;
    setRuns((current) => current.map((run) => run.id === targetId ? {
      ...run,
      status: 'Correcting',
      runKind: 'simulation',
      approval: 'feedback',
      feedback: feedback.slice(0, 10000),
      stage: 3,
      steps: workflowSteps,
      output: makeDemoOutput(run.prompt ?? run.title, feedback),
    } : run));
    setShowFeedback(false);
    setFeedback('');
    setNotice('Feedback applied to the demo run. It will revise the draft and request approval again.');
  };
  const approvePreview = (runId?: string) => {
    const targetId = runId ?? approvalRun?.id;
    if (!targetId) return;
    setRuns((current) => current.map((run) => {
      if (run.id !== targetId) return run;
      if (run.runKind === 'simulation' || run.approval === 'pending') return { ...run, runKind: 'simulation', approval: 'approved', status: 'Running', stage: 4, steps: workflowSteps };
      return { ...run, approval: 'approved', status: 'Completed', output: `${run.output ?? 'Sample result'} Supervisor approved the demo action; no external file was changed.` };
    }));
    setNotice('Demo approval recorded. The simulated run will continue; no external action will occur.');
  };
  const startDemoRun = () => {
    const prompt = draft.trim().slice(0, 10000);
    if (!prompt) return;
    const id = `demo_${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const runtimeSeconds = Math.max(18, 18 + Math.min(prompt.length, 100));
    const title = prompt.split(/[.!?]/)[0].trim().slice(0, 54) || 'Interactive demo task';
    const needsApproval = taskNeedsApproval(prompt);
    const newRun: Run = {
      id,
      title,
      status: 'Running',
      owner: 'You',
      initials: 'JD',
      elapsed: formatDuration(runtimeSeconds),
      cost: money(runtimeSeconds * DEMO_RATE_PER_SECOND, 4),
      time: 'just now',
      color: 'mint',
      steps: workflowSteps,
      runKind: 'simulation',
      approval: 'none',
      prompt,
      stage: 0,
      runtimeSeconds,
      ratePerSecond: DEMO_RATE_PER_SECOND,
    };
    setRuns((current) => [newRun, ...current]);
    setDraft('');
    setShowComposer(false);
    setActiveView('Runs');
    setSelectedRun(newRun);
    setNotice(needsApproval ? 'Demo task started. It will pause at the approval gate before its proposed external action.' : 'Demo task started. Results will appear in this run drawer shortly.');
  };
  const resetDemo = () => {
    setRuns(initialRuns);
    localStorage.removeItem('relay-demo-runs-v1');
    setSelectedRun(null);
    setNotice('Demo data reset to the original sample records.');
  };
  const exportUsageCsv = () => {
    const rows = [
      ['run_id', 'task', 'runtime_seconds', 'rate_per_second_usd', 'estimated_usage_usd', 'demo_credits', 'demo_invoice_reference', 'status', 'billing_mode'],
      ...runs.map((run) => [run.id, run.title, String(run.runtimeSeconds ?? 0), String(run.ratePerSecond ?? DEMO_RATE_PER_SECOND), getRunAmount(run).toFixed(4), getRunCredits(run).toFixed(2), run.runKind === 'simulation' ? `sim_inv_${run.id}` : 'seeded_sample_ref', run.status, run.runKind === 'simulation' ? 'demo_only_no_stripe' : 'illustrative_sample']),
    ];
    const csv = rows.map((row) => row.map((field) => `"${field.replaceAll('"', '""')}"`).join(',')).join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    link.download = 'autonomous-agent-hub-demo-usage.csv';
    link.click();
    URL.revokeObjectURL(link.href);
    setNotice('Downloaded the demo usage ledger as CSV. It contains no real billing data.');
  };
  const handleNav = (view: View) => {
    setActiveView(view);
  };

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onNavigate={handleNav} pendingCount={pendingApprovals.length} />
      <div className="app-main">
        <Header activeView={activeView} onNewRun={() => setShowComposer(true)} onSearch={setSearch} onNotify={() => setNotice('No new live notifications. Sample activity is shown below.')} />
        {activeView === 'Overview' && <Overview runs={filteredRuns} approvalRun={approvalRun} activeRun={activeRun} showIntegrationNotice={showIntegrationNotice} onSettings={() => handleNav('Settings')} onDismissNotice={() => setShowIntegrationNotice(false)} onNewRun={() => setShowComposer(true)} onApprove={approvePreview} onFeedback={handleFeedback} onSelectRun={setSelectedRun} onViewAll={() => handleNav('Runs')} />}
        {activeView === 'Runs' && <RunsPage runs={runs} search={search} onSelect={setSelectedRun} onNewRun={() => setShowComposer(true)} />}
        {activeView === 'Approvals' && <ApprovalsPage runs={runs} onApprove={approvePreview} onFeedback={handleFeedback} />}
        {activeView === 'Usage' && <UsagePage runs={runs} onSettings={() => handleNav('Settings')} onExport={exportUsageCsv} />}
        {activeView === 'Settings' && <SettingsPage onShowNotice={setNotice} onResetDemo={resetDemo} />}
        <footer className="app-footer"><div><span className="footer-status"><i />Interactive demo</span><span className="footer-divider">/</span><span>Simulated locally · no live tools or charges</span></div><a href="#safety" onClick={(event) => { event.preventDefault(); handleNav('Settings'); }}>Safety & setup <ArrowRight size={12} /></a></footer>
      </div>
      {selectedRunCurrent && <RunDetailDrawer run={selectedRunCurrent} onClose={() => setSelectedRun(null)} />}
      {showComposer && <Modal title="Create a new task" onClose={() => setShowComposer(false)}>
        <p className="modal-description">Run a local simulation to explore the workflow, sample result, supervisor gate, and usage meter. No model or tools are called.</p>
        <div className="demo-template-row"><span>Try a demo prompt</span>{demoTemplates.map((template) => <button key={template.label} className="template-chip" onClick={() => setDraft(template.prompt)}>{template.label}</button>)}</div>
        <label className="field-label" htmlFor="task-prompt">Task instructions</label>
        <textarea id="task-prompt" className="task-textarea" rows={4} maxLength={10000} placeholder="Example: Compare the public pricing pages for these three tools..." value={draft} onChange={(event) => setDraft(event.target.value)} />
        <div className="composer-safety"><Shield size={14} /><span>Prompts containing publish, send, post, write, delete, share, email, or upload pause for your demo approval.</span></div>
        <div className="modal-connection-warning"><CircleAlert size={16} /><span><strong>Demo mode only</strong>Results are deterministic sample text. Python, web scraping, markdown writes, Claude, and Stripe are not invoked.</span></div>
        <div className="modal-actions"><button className="soft-button" onClick={() => setShowComposer(false)}>Cancel</button><button className="primary-button" onClick={startDemoRun} disabled={!draft.trim()}><Play size={14} /> Run demo task</button></div>
      </Modal>}
      {showFeedback && <Modal title="Provide supervisor feedback" onClose={() => setShowFeedback(false)}>
        <p className="modal-description">Your note is applied to the simulated draft. The demo advances through correction and asks for approval again.</p>
        <label className="field-label" htmlFor="approval-feedback">Feedback for the agent</label>
        <textarea id="approval-feedback" className="task-textarea" rows={4} maxLength={10000} placeholder="Describe what should change before this action can proceed..." value={feedback} onChange={(event) => setFeedback(event.target.value)} />
        <div className="modal-connection-warning"><CircleAlert size={16} /><span><strong>Local simulation</strong>Feedback is saved in this browser’s demo run only. No agent or external system receives it.</span></div>
        <div className="modal-actions"><button className="soft-button" onClick={() => setShowFeedback(false)}>Cancel</button><button className="primary-button" onClick={saveFeedback} disabled={!feedback.trim()}><MessageSquareText size={14} /> Apply feedback</button></div>
      </Modal>}
      {notice && <div className="toast-notice" role="status"><CircleAlert size={16} /><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={15} /></button></div>}
    </div>
  );
}

export default App;
