// Pure numeric logic, shared by the UI and node --test.
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
// Percentages and scores: first clamp to 0..1,000,000, then to 0..100.
export function clampPercent(value) { return Math.round(clampNumber(clampNumber(value), 0, 100)); }
export function clampText(value, max = 100000) {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

const STATUSES = ['Running', 'Awaiting approval', 'Completed', 'Correcting'];
const APPROVALS = ['pending', 'approved', 'feedback', 'none'];
const COLORS = ['lavender', 'mint', 'peach', 'blue'];
export function clampMoney(value) { return clampNumber(value, 0, MAX_INPUT); }
export function formatMoney(value, decimals = 4) {
  const d = Math.round(clampNumber(decimals, 0, 6));
  return `$${clampMoney(value).toFixed(d)}`;
}
export function formatDuration(seconds) {
  const s = Math.round(clampNumber(seconds, 0, 359999));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
// Stored demo runs are never trusted as-is: a hand-edited or corrupted
// localStorage value must not produce NaN/Infinity money, impossible stages
// or megabyte prompts. Sample runs are merged back by the caller.
export function sanitizeRuns(runs) {
  if (!Array.isArray(runs)) return [];
  return runs.slice(0, 200).map((run, i) => {
    const r = run && typeof run === 'object' ? run : {};
    const runtimeSeconds = Math.round(clampNumber(r.runtimeSeconds, 0, 36000));
    const ratePerSecond = clampNumber(r.ratePerSecond === undefined ? 0.0008 : r.ratePerSecond, 0, 1);
    return {
      id: clampText(r.id, 100) || `demo_${i + 1}`,
      title: clampText(r.title, 300) || 'Interactive demo task',
      status: STATUSES.includes(r.status) ? r.status : 'Completed',
      owner: clampText(r.owner, 100) || 'You',
      initials: clampText(r.initials, 4) || 'JD',
      elapsed: formatDuration(runtimeSeconds),
      cost: formatMoney(runtimeSeconds * ratePerSecond),
      time: clampText(r.time, 100) || 'just now',
      color: COLORS.includes(r.color) ? r.color : 'mint',
      steps: Array.isArray(r.steps) ? r.steps.slice(0, 20).map((s) => clampText(s, 200)) : [],
      runKind: r.runKind === 'simulation' ? 'simulation' : 'sample',
      approval: APPROVALS.includes(r.approval) ? r.approval : 'none',
      prompt: r.prompt === undefined ? undefined : clampText(r.prompt, 10000),
      output: r.output === undefined ? undefined : clampText(r.output, 20000),
      feedback: r.feedback === undefined ? undefined : clampText(r.feedback, 10000),
      stage: Math.round(clampNumber(r.stage, 0, 5)),
      runtimeSeconds,
      ratePerSecond,
    };
  });
}
