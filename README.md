# Autonomous Agent Hub

> Autonomous does not have to mean unsupervised. Watch the run, approve the risky step.

A supervised workspace for multi-step AI task runs. The live preview simulates the full lifecycle locally, from planning and tool execution to evaluation, correction and reporting, and it pauses for a human decision before anything external would happen.

🚀 **Live Interactive Demo:** [Launch App](https://agenthub.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Autonomous Agent Hub overview with sample run metrics, a five stage agent workflow and a competitive landscape brief paused for approval](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

Product and operations leaders who want agents doing real work, but need to see what is running, what it costs, and where a person still says yes.

## What it does

- One overview for active runs, runs needing approval, completed work and usage today, with sample data clearly labelled.
- A five stage workflow view, planning, tool execution, evaluation, correction and reporting, so a stuck run shows exactly where it stopped.
- An approval queue for external actions. Review the proposed output, approve it, or send feedback and let the simulated run revise.
- A task composer with starter templates for summarising feedback, analysing a sample CSV and preparing a research brief.
- Simulated usage metering in credits and dollars, calculated from run time, so the cost conversation happens before live services are connected.
- Safety and setup screens that show the guardrails as a preview policy, including human review before external actions.
- Light and dark themes (saved choice wins, else your system setting), WCAG AA text in both, 44px controls, and stored demo runs repaired on load so corrupted local data can never show NaN or Infinity usage.

## What to try first

1. Open the approval queue and read the competitive landscape brief that is paused at the gate.
2. Approve it, or send feedback instead, and watch the run state change.
3. Create a task from a template and follow it through the workflow stages.

## Status

Interactive demo, simulated locally in your browser. Sample records and fictional names, no live agent connection, no API calls, no external actions and no payments. Live execution and billing stay disabled until those services are configured.

## Run locally

This is a pnpm workspace. The web app lives in `artifacts/agent-platform` and its Vite config requires `PORT` and `BASE_PATH`.

```bash
pnpm install
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/agent-platform dev
# open http://localhost:5173
```

## Tech stack

React and TypeScript with Vite and Tailwind CSS, in a pnpm workspace that also holds an API server artifact and shared libraries.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, open an issue before large changes, keep pull requests focused, and run `node tests/smoke.test.mjs` before submitting. Never commit secrets, API keys or personal information.

## Licence

MIT, see [LICENSE](LICENSE).
