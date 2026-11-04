import { useMemo, useState, type ReactNode } from 'react';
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
  },
];

const activityItems = [
  { icon: CheckCircle2, tone: 'success', title: 'Run completed', detail: 'Extract product themes from feedback', time: '21 min ago' },
  { icon: ShieldAlert, tone: 'warning', title: 'Approval requested', detail: 'External action · Competitive landscape brief', time: '2 min ago' },
  { icon: Activity, tone: 'info', title: 'Run started', detail: 'Summarize Q3 customer interviews', time: '8 min ago' },
];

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
        <button className="icon-button notification-button" aria-label="Notifications" onClick={onNotify}><Bell size={17} /><i /></button>
        <button className="primary-button top-new-run" onClick={onNewRun}><Plus size={16} /> New run</button>
        <button className="avatar avatar-header" aria-label="Open profile">JD</button>
      </div>
    </header>
  );
}

function Sidebar({ activeView, onNavigate }: { activeView: View; onNavigate: (view: View) => void }) {
  return (
    <aside className="sidebar">
      <div className="brand-row">
        <div className="brand-mark"><Sparkles size={19} strokeWidth={2.2} /></div>
        <div className="brand-name">relay<span>.</span></div>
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
            {count && <span className="nav-count">{count}</span>}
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
        <strong>Live runs are not connected</strong>
        <span>Claude and Stripe are required before tasks can execute or incur charges. Nothing runs in this preview.</span>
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

function PipelinePanel() {
  const steps = [
    { title: 'Planning', state: 'done', icon: Sparkles },
    { title: 'Tool execution', state: 'done', icon: Globe2 },
    { title: 'Evaluation', state: 'active', icon: Fingerprint },
    { title: 'Correction', state: 'next', icon: Settings2 },
    { title: 'Reporting', state: 'next', icon: FileText },
  ];
  return (
    <section className="panel pipeline-panel">
      <div className="panel-heading">
        <div><h2>Agent workflow</h2><p>Resilient, multi-step execution lifecycle</p></div>
        <span className="live-state"><i /> Sample run</span>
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
            <small>{state === 'done' ? 'Complete' : state === 'active' ? 'In progress' : 'Up next'}</small>
          </div>
        ))}
      </div>
      <div className="pipeline-footer">
        <span><span className="pulse-dot" /> Demo lifecycle · no agent is executing</span>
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
      <div className="panel-bottom-note"><LockKeyhole size={13} /> Demo records only · not persisted or connected to a live agent</div>
    </section>
  );
}

function ApprovalCard({
  status,
  onApprove,
  onFeedback,
}: {
  status: 'pending' | 'approved' | 'feedback';
  onApprove: () => void;
  onFeedback: () => void;
}) {
  return (
    <section className={`approval-card ${status !== 'pending' ? 'approval-card-resolved' : ''}`}>
      <div className="approval-card-top">
        <div className="approval-icon"><ShieldAlert size={17} /></div>
        <span className="approval-label">{status === 'pending' ? 'NEEDS YOUR REVIEW' : 'PREVIEW ACTION RECORDED'}</span>
        <span className="approval-time">2 min ago</span>
      </div>
      <h3>Publish research summary</h3>
      <p className="approval-description">The agent wants to write a summary to the shared project log. This is an external action and requires supervisor approval.</p>
      <div className="approval-action-detail">
        <div className="action-detail-icon"><FileText size={16} /></div>
        <div><span>PROPOSED ACTION</span><strong>Write to project markdown log</strong></div>
        <span className="risk-pill"><span />External</span>
      </div>
      {status === 'pending' ? (
        <>
          <div className="approval-progress"><span>Paused at approval gate</span><b>3 of 5 steps</b></div>
          <div className="approval-buttons">
            <button className="approve-button" onClick={onApprove}><Check size={15} /> Approve in preview</button>
            <button className="feedback-button" onClick={onFeedback}><MessageSquareText size={15} /> Provide feedback</button>
          </div>
          <div className="approval-disclaimer"><LockKeyhole size={12} /> Preview only — no external action will be performed</div>
        </>
      ) : (
        <div className="approval-resolved-message">
          <CheckCircle2 size={16} />
          {status === 'approved' ? 'Preview approval recorded. The agent did not resume.' : 'Preview feedback recorded. The agent did not resume.'}
        </div>
      )}
    </section>
  );
}

function ActivityPanel() {
  return (
    <section className="panel activity-panel">
      <div className="panel-heading">
        <div><h2>Activity <DemoTag /></h2><p>Workspace events</p></div>
        <button className="icon-button plain-button" aria-label="More activity options"><MoreHorizontal size={18} /></button>
      </div>
      <div className="activity-list">
        {activityItems.map(({ icon: Icon, tone, title, detail, time }) => (
          <div className="activity-item" key={title}>
            <div className={`activity-icon activity-${tone}`}><Icon size={15} /></div>
            <div className="activity-copy"><strong>{title}</strong><span>{detail}</span><small>{time}</small></div>
          </div>
        ))}
      </div>
      <button className="activity-link">View activity log <ArrowRight size={13} /></button>
    </section>
  );
}

function Overview({
  runs,
  approvalState,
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
  approvalState: 'pending' | 'approved' | 'feedback';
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
        <MetricCard icon={Activity} label="Active runs" value="2" trend="+1" color="metric-violet" footnote="vs. previous 7 days" />
        <MetricCard icon={ShieldAlert} label="Needs approval" value="1" color="metric-amber" footnote="Waiting on your review" />
        <MetricCard icon={CheckCircle2} label="Completed today" value="12" trend="+18%" color="metric-green" footnote="vs. previous 7 days" />
        <MetricCard icon={Coins} label="Usage today" value="$0.39" color="metric-blue" footnote="Illustrative sample amount" />
      </div>
      <div className="demo-data-banner"><CircleAlert size={14} /><span>All metrics and activity shown are sample data. No agent runs or charges are active.</span><DemoTag /></div>
      <PipelinePanel />
      <div className="dashboard-lower">
        <RecentRuns runs={runs} onSelect={onSelectRun} onViewAll={onViewAll} />
        <div className="dashboard-right">
          <ApprovalCard status={approvalState} onApprove={onApprove} onFeedback={onFeedback} />
          <ActivityPanel />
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
      <div className="demo-data-banner"><CircleAlert size={14} /><span>These are sample records for the interface preview, not live agent executions.</span><DemoTag /></div>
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

function ApprovalsPage({ status, onApprove, onFeedback }: { status: 'pending' | 'approved' | 'feedback'; onApprove: () => void; onFeedback: () => void }) {
  return (
    <main className="main-content">
      <PageHeading eyebrow="SUPERVISION" title="Approvals" description="Review external actions before an agent is allowed to proceed." />
      <div className="approval-safety-note"><Shield size={16} /><span><strong>Human review is required.</strong> In a live workflow, approval pauses the graph until a supervisor approves or provides feedback.</span></div>
      <div className="approval-layout">
        <section className="panel approval-queue-panel">
          <div className="panel-heading"><div><h2>Approval queue <DemoTag /></h2><p>Sample request · not a live task</p></div><span className="queue-count">{status === 'pending' ? '1 pending' : '0 pending'}</span></div>
          {status === 'pending' ? (
            <button className="approval-queue-item selected">
              <div className="queue-leading"><ShieldAlert size={16} /></div>
              <div className="queue-copy"><strong>Publish research summary</strong><span>Competitive landscape brief</span><small>Requested 2 min ago</small></div>
              <ChevronRight size={16} />
            </button>
          ) : (
            <div className="queue-empty"><CheckCircle2 size={19} /><strong>Preview request reviewed</strong><span>No live workflow was resumed.</span></div>
          )}
        </section>
        <div className="approval-detail-column">
          <ApprovalCard status={status} onApprove={onApprove} onFeedback={onFeedback} />
          <section className="panel approval-run-context">
            <div className="panel-heading"><div><h2>Run context</h2><p>Details available for review</p></div></div>
            <div className="context-task"><div className="context-task-icon"><Sparkles size={15} /></div><div><span>TASK</span><strong>Competitive landscape brief</strong></div></div>
            <div className="context-grid"><div><span>REQUESTED BY</span><strong>Relay agent · sample</strong></div><div><span>RISK LEVEL</span><strong className="text-amber"><CircleAlert size={13} /> External action</strong></div></div>
            <div className="context-log"><span>AGENT NOTE</span><p>“Research synthesis is ready. I’m requesting permission to publish the findings to the shared project markdown log.”</p></div>
          </section>
        </div>
      </div>
    </main>
  );
}

function UsagePage({ onSettings, onExport }: { onSettings: () => void; onExport: () => void }) {
  const entries = [
    ['Competitive landscape brief', '02:41', '$0.13', 'Awaiting approval'],
    ['Summarize Q3 customer interviews', '01:18', '$0.06', 'Running'],
    ['Extract product themes from feedback', '00:54', '$0.04', 'Completed'],
    ['Prepare weekly research digest', '03:07', '$0.16', 'Correcting'],
  ];
  return (
    <main className="main-content">
      <PageHeading eyebrow="BILLING" title="Usage & billing" description="Track estimated execution time and understand how usage is calculated." action={<button className="soft-button"><ChevronDown size={14} /> This month</button>} />
      <div className="demo-data-banner"><CircleAlert size={14} /><span>All amounts are illustrative sample values. No payment method is connected and no charges have been made.</span><DemoTag /></div>
      <div className="usage-summary-grid">
        <div className="metric-card usage-total"><div className="metric-top"><div className="metric-icon metric-blue"><Coins size={17} /></div><span className="metric-period">This month</span></div><div className="metric-label">Estimated usage</div><div className="metric-value">$8.42</div><div className="metric-footnote">Sample amount · not a real balance</div></div>
        <div className="metric-card"><div className="metric-top"><div className="metric-icon metric-violet"><Timer size={17} /></div><span className="metric-period">This month</span></div><div className="metric-label">Agent runtime</div><div className="metric-value">2h 14m</div><div className="metric-footnote">Illustrative sample duration</div></div>
        <div className="metric-card"><div className="metric-top"><div className="metric-icon metric-green"><Activity size={17} /></div><span className="metric-period">This month</span></div><div className="metric-label">Billable runs</div><div className="metric-value">84</div><div className="metric-footnote">Illustrative sample count</div></div>
      </div>
      <div className="usage-content-grid">
        <section className="panel usage-chart-panel">
          <div className="panel-heading"><div><h2>Daily usage <DemoTag /></h2><p>Illustrative runtime charges by day</p></div><span className="chart-total">$8.42</span></div>
          <div className="chart-area">
            <div className="chart-y-labels"><span>$2.00</span><span>$1.50</span><span>$1.00</span><span>$0.50</span><span>$0.00</span></div>
            <div className="chart-plot">
              <div className="chart-gridline" /><div className="chart-gridline" /><div className="chart-gridline" /><div className="chart-gridline" />
              <div className="bars">
                {[28, 42, 33, 56, 39, 67, 45, 52, 35, 73, 48, 60, 43, 82, 57, 68, 47, 74, 61, 90, 55, 77, 64, 86, 69, 48, 74, 92].map((height, index) => (
                  <div className={`chart-bar ${index === 19 ? 'chart-bar-highlight' : ''}`} style={{ height: `${height}%` }} key={index} title={`Sample day ${index + 1}`} />
                ))}
              </div>
              <div className="chart-x-labels"><span>Oct 1</span><span>Oct 7</span><span>Oct 14</span><span>Oct 21</span><span>Oct 28</span></div>
            </div>
          </div>
          <div className="chart-legend"><span><i /> Agent runtime · example only</span><span>Illustrative rate, not a live price</span></div>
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
        <div className="panel-heading"><div><h2>Recent usage <DemoTag /></h2><p>Sample run-level breakdown</p></div><button className="text-action" onClick={onExport}>Export <ArrowDownRight size={14} /></button></div>
        <div className="usage-table-head"><span>RUN</span><span>RUNTIME</span><span>ESTIMATED USAGE</span><span>STATUS</span></div>
        {entries.map(([name, runtime, amount, state]) => <div className="usage-row" key={name}><div className="usage-run-name"><div className="run-symbol run-symbol-lavender"><Sparkles size={14} /></div><strong>{name}</strong></div><span>{runtime}</span><strong>{amount}</strong><span className={`usage-state usage-state-${state.toLowerCase().replace(' ', '-')}`}>{state}</span></div>)}
      </section>
    </main>
  );
}

function SettingsPage({ onShowNotice }: { onShowNotice: (message: string) => void }) {
  return (
    <main className="main-content">
      <PageHeading eyebrow="WORKSPACE" title="Settings" description="Configure model access, tools, safety rules and billing connections." />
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
  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside className="run-drawer" onClick={(event) => event.stopPropagation()} aria-label="Run details">
        <div className="drawer-header"><div><span className="eyebrow">SAMPLE RUN · {run.id}</span><button className="drawer-close" onClick={onClose} aria-label="Close run details"><X size={18} /></button></div><h2>{run.title}</h2><StatusBadge status={run.status} /></div>
        <div className="drawer-metrics"><div><span>Duration</span><strong>{run.elapsed}</strong></div><div><span>Est. usage</span><strong>{run.cost}</strong></div></div>
        <div className="drawer-section-title">Workflow timeline <DemoTag /></div>
        <div className="timeline">
          {run.steps.map((step, index) => <div className={`timeline-item ${index < 2 ? 'timeline-done' : ''} ${index === 2 ? 'timeline-current' : ''}`} key={step}><div className="timeline-node">{index < 2 ? <Check size={11} /> : <span />}</div><div><strong>{step}</strong><span>{index === 3 ? 'Waiting for supervisor review' : index < 2 ? 'Complete · sample event' : 'Sample state'}</span></div></div>)}
        </div>
        <div className="drawer-disclaimer"><CircleAlert size={15} />No live task is running. This timeline is sample data.</div>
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
  const [runs] = useState(initialRuns);
  const [search, setSearch] = useState('');
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [draft, setDraft] = useState('');
  const [approvalState, setApprovalState] = useState<'pending' | 'approved' | 'feedback'>('pending');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [notice, setNotice] = useState('');
  const [showIntegrationNotice, setShowIntegrationNotice] = useState(true);

  const filteredRuns = useMemo(() => runs.filter((run) =>
    `${run.title} ${run.id} ${run.owner}`.toLowerCase().includes(search.toLowerCase()),
  ), [runs, search]);

  const handleFeedback = () => setShowFeedback(true);
  const saveFeedback = () => {
    setShowFeedback(false);
    setApprovalState('feedback');
    setFeedback('');
    setNotice('Preview feedback recorded. No task was resumed.');
  };
  const approvePreview = () => {
    setApprovalState('approved');
    setNotice('Preview approval recorded. No external action was performed.');
  };
  const handleNav = (view: View) => {
    setActiveView(view);
  };

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onNavigate={handleNav} />
      <div className="app-main">
        <Header activeView={activeView} onNewRun={() => setShowComposer(true)} onSearch={setSearch} onNotify={() => setNotice('No new live notifications. Sample activity is shown below.')} />
        {activeView === 'Overview' && <Overview runs={filteredRuns} approvalState={approvalState} showIntegrationNotice={showIntegrationNotice} onSettings={() => handleNav('Settings')} onDismissNotice={() => setShowIntegrationNotice(false)} onNewRun={() => setShowComposer(true)} onApprove={approvePreview} onFeedback={handleFeedback} onSelectRun={setSelectedRun} onViewAll={() => handleNav('Runs')} />}
        {activeView === 'Runs' && <RunsPage runs={runs} search={search} onSelect={setSelectedRun} onNewRun={() => setShowComposer(true)} />}
        {activeView === 'Approvals' && <ApprovalsPage status={approvalState} onApprove={approvePreview} onFeedback={handleFeedback} />}
        {activeView === 'Usage' && <UsagePage onSettings={() => handleNav('Settings')} onExport={() => setNotice('This usage table contains sample data only; there is no live ledger to export.')} />}
        {activeView === 'Settings' && <SettingsPage onShowNotice={setNotice} />}
        <footer className="app-footer"><div><span className="footer-status"><i />Preview environment</span><span className="footer-divider">/</span><span>Sample records · nothing is executing or billing</span></div><a href="#safety" onClick={(event) => { event.preventDefault(); handleNav('Settings'); }}>Safety & setup <ArrowRight size={12} /></a></footer>
      </div>
      {selectedRun && <RunDetailDrawer run={selectedRun} onClose={() => setSelectedRun(null)} />}
      {showComposer && <Modal title="Create a new task" onClose={() => setShowComposer(false)}>
        <p className="modal-description">Describe a bounded task for your agent. Live runs are disabled until Claude and the agent service are connected.</p>
        <label className="field-label" htmlFor="task-prompt">Task instructions</label>
        <textarea id="task-prompt" className="task-textarea" rows={4} placeholder="Example: Compare the public pricing pages for these three tools..." value={draft} onChange={(event) => setDraft(event.target.value)} />
        <div className="composer-safety"><Shield size={14} /><span>External actions will pause for your approval. Python analysis is isolated and has no network access.</span></div>
        <div className="modal-connection-warning"><CircleAlert size={16} /><span><strong>Cannot start a live run</strong>Connect Anthropic Claude and the agent backend in Settings first. This draft will not be sent or stored.</span></div>
        <div className="modal-actions"><button className="soft-button" onClick={() => setShowComposer(false)}>Cancel</button><button className="primary-button disabled-button" onClick={() => setNotice('Live runs are unavailable: Claude and the agent backend are not connected. Your draft was not sent.')} disabled={!draft.trim()}><Play size={14} /> Start live run</button></div>
      </Modal>}
      {showFeedback && <Modal title="Provide supervisor feedback" onClose={() => setShowFeedback(false)}>
        <p className="modal-description">In a live run, this note would return to the paused agent for correction. Here, it only updates the sample approval state.</p>
        <label className="field-label" htmlFor="approval-feedback">Feedback for the agent</label>
        <textarea id="approval-feedback" className="task-textarea" rows={4} placeholder="Describe what should change before this action can proceed..." value={feedback} onChange={(event) => setFeedback(event.target.value)} />
        <div className="modal-connection-warning"><CircleAlert size={16} /><span><strong>Preview only</strong>Feedback will not be sent to an agent or used to perform an external action.</span></div>
        <div className="modal-actions"><button className="soft-button" onClick={() => setShowFeedback(false)}>Cancel</button><button className="primary-button" onClick={saveFeedback} disabled={!feedback.trim()}><MessageSquareText size={14} /> Save preview feedback</button></div>
      </Modal>}
      {notice && <div className="toast-notice" role="status"><CircleAlert size={16} /><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={15} /></button></div>}
    </div>
  );
}

export default App;
