import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

const DASHBOARD = `${import.meta.env.BASE_URL}agent-hub-dashboard.jpg`;
const EASE = [0.22, 1, 0.36, 1] as const;

function Scene({ tone, children }: { tone: string; children: ReactNode }) {
  return (
    <motion.section
      className={`film-scene ${tone}`}
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.012 }}
      transition={{ duration: 0.48, ease: EASE }}
    >
      {children}
    </motion.section>
  );
}

function DashboardFrame({ size = 'screen-md', className = '' }: { size?: string; className?: string }) {
  return (
    <motion.div
      className={`screen-frame ${size} ${className}`}
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <img src={DASHBOARD} alt="Complete Autonomous Agent Hub dashboard overview" />
      <i className="screen-corner tl" />
      <i className="screen-corner br" />
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

export function Scene1() {
  return (
    <Scene tone="scene-ink">
      <div style={{ position: 'absolute', left: '7vw', top: '14vh', width: '47vw', zIndex: 2 }}>
        <Eyebrow>Autonomous Agent Hub / field guide 01</Eyebrow>
        <motion.h1
          className="display-type"
          style={{ marginTop: '3.8vh', fontSize: '10.7vmin', maxWidth: '9ch' }}
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.62, delay: 0.16, ease: EASE }}
        >
          WORK
          <br />
          MOVES.
        </motion.h1>
        <motion.div
          className="display-type"
          style={{ marginTop: '1.9vh', color: '#a894e8', fontSize: '7.1vmin' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.72, ease: EASE }}
        >
          YOU STAY IN VIEW.
        </motion.div>
        <motion.p
          className="body-copy"
          style={{ marginTop: '3.1vh', maxWidth: '35vw', color: 'rgba(244,242,235,.76)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.45, duration: 0.6 }}
        >
          One workspace. A human in the loop.
        </motion.p>
      </div>
      <DashboardFrame size="screen-sm" className="scene1-screen" />
      <motion.div
        className="route-line"
        style={{ position: 'absolute', right: '7vw', top: '54vh', width: '42vw', zIndex: 1 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: [0, 1, 1.1] }}
        transition={{ duration: 9.65, times: [0, 0.92, 1], delay: 0.05, ease: 'linear' }}
      />
      <motion.div
        className="route-dot"
        style={{ position: 'absolute', top: '53.4vh', right: '6.5vw', zIndex: 2 }}
        animate={{ scale: [1, 1.22, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="mono-copy" style={{ position: 'absolute', bottom: '7vh', left: '7vw', color: 'rgba(244,242,235,.45)' }}>
        SUPERVISED WORKFLOWS / 16:9
      </div>
    </Scene>
  );
}

export function Scene2() {
  return (
    <Scene tone="scene-porcelain">
      <div style={{ position: 'absolute', left: '8vw', top: '12vh', width: '35vw' }}>
        <Eyebrow>A short route through the workspace</Eyebrow>
        <div style={{ marginTop: '5.5vh', display: 'grid', gap: '3vh' }}>
          {[
            ['01', 'ORIENT'],
            ['02', 'FOLLOW'],
            ['03', 'REVIEW'],
          ].map(([number, word], index) => (
            <motion.div
              key={word}
              className="chapter-tag"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.22 + index * 0.58, duration: 0.55, ease: EASE }}
              style={{ fontSize: '5.6vmin' }}
            >
              <span>{number}</span>{word}
            </motion.div>
          ))}
        </div>
        <motion.p
          className="body-copy"
          style={{ maxWidth: '35vw', marginTop: '4vh', color: '#687084' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.65, duration: 0.6 }}
        >
          Self-guided, at your pace. Live intro, when you want a person.
        </motion.p>
      </div>
      <motion.div
        style={{ position: 'absolute', left: '44vw', top: '18vh', height: '57vh', width: '1px', background: '#d59b4a', transformOrigin: 'top' }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <DashboardFrame size="screen-md" className="scene2-screen" />
      <motion.div
        className="route-dot"
        style={{ position: 'absolute', left: '43.45vw', top: '72vh' }}
        animate={{ y: [0, -420, -420], opacity: [1, 1, 0.8] }}
        transition={{ duration: 9.8, times: [0, 0.98, 1], ease: EASE }}
      />
      <div className="mono-copy" style={{ position: 'absolute', bottom: '7vh', right: '7vw', color: '#8b91a0' }}>
        CHAPTER 01—03 / START HERE
      </div>
    </Scene>
  );
}

export function Scene3() {
  return (
    <Scene tone="scene-ink">
      <div style={{ position: 'absolute', top: '7vh', left: '7vw', right: '7vw', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
        <div>
          <Eyebrow>01 / Workspace overview</Eyebrow>
          <h2 className="display-type" style={{ marginTop: '1.6vh', fontSize: '6.7vmin' }}>YOUR WORKSPACE, IN VIEW.</h2>
        </div>
        <div className="mono-copy" style={{ color: 'rgba(244,242,235,.55)' }}>ACTIVITY / REVIEW / USAGE</div>
      </div>
      <DashboardFrame size="screen-xl" className="scene3-screen" />
      <motion.div
        className="route-line"
        style={{ position: 'absolute', top: '88vh', left: '8vw', width: '84vw' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.1, duration: 8.8, ease: 'linear' }}
      />
      <motion.div
        style={{ position: 'absolute', top: '42vh', left: '7vw', width: '13vw', color: '#d59b4a' }}
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.6, duration: 0.5 }}
      >
        <div className="caption-rule" />
        <div className="mono-copy" style={{ marginTop: '1vh' }}>OVERVIEW</div>
      </motion.div>
      <motion.div
        style={{ position: 'absolute', right: '7vw', top: '65vh', color: '#a894e8' }}
        initial={{ opacity: 0, x: 15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.5 }}
      >
        <div className="caption-rule" />
        <div className="mono-copy" style={{ marginTop: '1vh' }}>LIVE STATUS</div>
      </motion.div>
    </Scene>
  );
}

export function Scene4() {
  const metrics = [
    ['2', 'Active runs'],
    ['1', 'Needs approval'],
    ['12', 'Completed today'],
    ['$0.3900', 'Usage today'],
  ];
  return (
    <Scene tone="scene-paper">
      <div style={{ position: 'absolute', left: '7vw', top: '9vh', right: '7vw' }}>
        <Eyebrow>02 / At a glance</Eyebrow>
        <h2 className="display-type" style={{ marginTop: '1.5vh', fontSize: '7.7vmin' }}>THE OVERVIEW, AT A GLANCE.</h2>
      </div>
      <div style={{ position: 'absolute', left: '8vw', right: '8vw', top: '34vh', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2vw', zIndex: 2 }}>
        {metrics.map(([value, label], index) => (
          <motion.div
            key={label}
            className="metric-cell"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 + index * 0.42, duration: 0.6, ease: EASE }}
          >
            <div className="metric-label">{label}</div>
            <div className="metric-value" style={{ marginTop: '1.6vh', fontSize: value.length > 4 ? '4.15vmin' : '6vmin' }}>{value}</div>
            <div className="mono-copy" style={{ color: '#8b91a0', marginTop: '1vh' }}>TODAY / SAMPLE</div>
          </motion.div>
        ))}
      </div>
      <DashboardFrame size="screen-xs" className="scene4-screen" />
      <div className="mono-copy" style={{ position: 'absolute', bottom: '7vh', left: '8vw', color: '#687084' }}>
        SAMPLE + SIMULATED USAGE
      </div>
      <motion.div
        style={{ position: 'absolute', bottom: '9vh', right: '8vw', width: '41vw', height: '1px', background: 'rgba(32,39,60,.25)', transformOrigin: 'left' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 2.8, duration: 7, ease: 'linear' }}
      />
    </Scene>
  );
}

export function Scene5() {
  const steps = [
    ['Planning', 'Complete'],
    ['Tool execution', 'Complete'],
    ['Evaluation', 'In progress'],
    ['Correction', 'Up next'],
    ['Reporting', 'Up next'],
  ];
  return (
    <Scene tone="scene-porcelain">
      <div style={{ position: 'absolute', top: '10vh', left: '7vw' }}>
        <Eyebrow>03 / Agent workflow</Eyebrow>
        <h2 className="display-type" style={{ marginTop: '1.5vh', fontSize: '8.8vmin' }}>FOLLOW THE WORK.</h2>
      </div>
      <div style={{ position: 'absolute', left: '8vw', right: '8vw', top: '43vh', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '1.2vw' }}>
        <motion.div
          style={{ position: 'absolute', height: '1px', left: '0', right: '0', top: '1.05vmin', background: 'rgba(32,39,60,.25)', transformOrigin: 'left' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 9.7, ease: 'linear' }}
        />
        {steps.map(([label, status], index) => (
          <motion.div
            key={label}
            style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1.3vh' }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.55, duration: 0.48, ease: EASE }}
          >
            <span className={`step-node ${index < 2 ? '' : index === 2 ? 'review' : 'pending'}`} />
            <div className="stage-label">{label}</div>
            <div className="stage-state">{status}</div>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="gate-border"
        style={{ position: 'absolute', left: '7vw', bottom: '11vh', width: '39vw', padding: '1.55vh 1.6vw' }}
        initial={{ opacity: 0, scaleX: 0.6 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 3.5, duration: 0.7, ease: EASE }}
      >
        <div className="mono-copy accent-amber">HUMAN REVIEW</div>
        <div className="body-copy" style={{ marginTop: '1vh' }}>An external action waits here.</div>
      </motion.div>
      <DashboardFrame size="screen-xs" className="scene5-screen" />
      <div className="mono-copy" style={{ position: 'absolute', right: '8vw', bottom: '7vh', color: '#687084' }}>PLAN → EXECUTE → REVIEW</div>
    </Scene>
  );
}

export function Scene6() {
  const runs = [
    ['Competitive landscape brief', 'Awaiting approval', '02:41'],
    ['Summarize Q3 customer interviews', 'Running', '01:18'],
    ['Extract product themes from feedback', 'Completed', '00:54'],
    ['Prepare weekly research digest', 'Correcting', '03:07'],
  ];
  return (
    <Scene tone="scene-paper">
      <div style={{ position: 'absolute', left: '7vw', top: '10vh', width: '56vw' }}>
        <Eyebrow>04 / Runs</Eyebrow>
        <h2 className="display-type" style={{ marginTop: '1.5vh', fontSize: '8.3vmin' }}>EVERY RUN HAS A STORY.</h2>
        <div className="mono-copy" style={{ marginTop: '2.2vh', color: '#687084' }}>TASK / STATUS / DURATION</div>
      </div>
      <div style={{ position: 'absolute', left: '8vw', top: '40vh', width: '55vw' }}>
        {runs.map(([title, status, time], index) => (
          <motion.div
            className="ledger-row"
            key={title}
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.58, duration: 0.5, ease: EASE }}
          >
            <div className="ledger-title">{title}</div>
            <div className={`ledger-status ${index === 0 ? 'pending' : ''}`}>{status}</div>
            <div className="ledger-time">{time}</div>
          </motion.div>
        ))}
      </div>
      <DashboardFrame size="screen-xs" className="scene6-screen" />
      <motion.div
        className="sample-stamp"
        style={{ position: 'absolute', right: '14vw', bottom: '13vh', color: '#936c31' }}
        initial={{ opacity: 0, scale: 1.4, rotate: 0 }}
        animate={{ opacity: 1, scale: 1, rotate: -5 }}
        transition={{ delay: 3.4, duration: 0.44, ease: EASE }}
      >
        SAMPLE DATA
      </motion.div>
      <motion.div className="route-line" style={{ position: 'absolute', left: '8vw', bottom: '11vh', width: '37vw' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 4, duration: 5.7, ease: 'linear' }} />
    </Scene>
  );
}

export function Scene7() {
  return (
    <Scene tone="scene-plum">
      <div style={{ position: 'absolute', left: '7vw', top: '11vh' }}>
        <Eyebrow>05 / Approval gate</Eyebrow>
      </div>
      <motion.div
        className="gate-border"
        style={{ position: 'absolute', left: '8vw', top: '26vh', width: '53vw', padding: '3vh 3vw', background: 'rgba(255,255,255,.035)' }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="mono-copy accent-amber">AWAITING APPROVAL</div>
        <h2 className="display-type" style={{ fontSize: '7.2vmin', marginTop: '1.6vh' }}>PAUSE BEFORE THE OUTSIDE WORLD.</h2>
        <div className="body-copy" style={{ marginTop: '2.5vh', color: 'rgba(244,242,235,.74)' }}>Review the proposed action and output before anything proceeds.</div>
        <div style={{ marginTop: '3vh', padding: '1.5vh 1.3vw', border: '1px solid rgba(244,242,235,.18)', display: 'flex', gap: '1.4vw', alignItems: 'center' }}>
          <span className="route-dot" style={{ color: '#d59b4a' }} />
          <div>
            <div className="mono-copy" style={{ color: 'rgba(244,242,235,.52)' }}>PROPOSED ACTION</div>
            <div style={{ marginTop: '.65vh', fontSize: '2.1vmin', fontWeight: 600 }}>Prepare a summary for the shared project log.</div>
          </div>
        </div>
        <div className="mono-copy accent-amber" style={{ marginTop: '2vh' }}>NO EXTERNAL ACTION IS PERFORMED</div>
      </motion.div>
      <DashboardFrame size="screen-xs" className="scene7-screen" />
      <motion.div
        className="route-line"
        style={{ position: 'absolute', right: '7vw', top: '62vh', width: '25vw' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.4, duration: 8.3, ease: 'linear' }}
      />
      <motion.div
        style={{ position: 'absolute', right: '7vw', top: '57vh', width: '11vw', height: '11vw', border: '1px solid rgba(213,155,74,.65)', borderRadius: '50%' }}
        animate={{ scale: [0.68, 1, 1.14], opacity: [0.12, 0.45, 0] }}
        transition={{ delay: 2.3, duration: 3.5, repeat: Infinity, ease: 'easeOut' }}
      />
    </Scene>
  );
}

export function Scene8() {
  return (
    <Scene tone="scene-violet">
      <div style={{ position: 'absolute', left: '7vw', top: '9vh' }}>
        <Eyebrow>06 / A supervised choice</Eyebrow>
        <h2 className="display-type" style={{ marginTop: '1.6vh', maxWidth: '13ch', fontSize: '7.6vmin' }}>TWO WAYS TO GUIDE THE NEXT STEP.</h2>
      </div>
      <motion.div
        className="fork-path"
        style={{ position: 'absolute', left: '19vw', top: '59vh', width: '55vw', transform: 'rotate(-12deg)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.25, duration: 1.1, ease: EASE }}
      />
      <motion.div className="path-card approve" style={{ position: 'absolute', left: '14vw', top: '44vh', width: '23vw' }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.55 }}>
        <div className="mono-copy accent-amber">ROUTE A</div>
        <div className="display-type" style={{ marginTop: '1vh', fontSize: '3.5vmin' }}>Approve demo</div>
      </motion.div>
      <motion.div className="path-card" style={{ position: 'absolute', left: '45vw', top: '44vh', width: '23vw' }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.65, duration: 0.55 }}>
        <div className="mono-copy accent-violet">ROUTE B</div>
        <div className="display-type" style={{ marginTop: '1vh', fontSize: '3.5vmin' }}>Provide feedback</div>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '35vw', top: '68vh', display: 'flex', alignItems: 'center', gap: '1.2vmin' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}>
        <span className="step-node review" />
        <span className="mono-copy">HUMAN REVIEW</span>
      </motion.div>
      <DashboardFrame size="screen-xs" className="scene8-screen" />
      <div className="mono-copy" style={{ position: 'absolute', left: '7vw', bottom: '7vh', color: '#687084' }}>PREVIEW ONLY / NO EXTERNAL ACTION</div>
      <motion.div
        className="route-line"
        style={{ position: 'absolute', left: '8vw', bottom: '10vh', width: '84vw' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 7.5, duration: 2.3, ease: 'linear' }}
      />
    </Scene>
  );
}

export function Scene9() {
  return (
    <Scene tone="scene-ink">
      <div style={{ position: 'absolute', left: '8vw', top: '12vh' }}>
        <Eyebrow>07 / Usage</Eyebrow>
        <h2 className="display-type" style={{ marginTop: '1.6vh', fontSize: '7.8vmin' }}>USAGE, WITHOUT SURPRISES.</h2>
      </div>
      <div style={{ position: 'absolute', left: '8vw', top: '39vh' }}>
        <motion.div className="counter" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7, ease: EASE }}>$0.3900</motion.div>
        <div className="mono-copy" style={{ marginTop: '1.4vh', color: 'rgba(244,242,235,.62)' }}>USAGE TODAY</div>
        <motion.div className="sample-stamp" style={{ display: 'inline-block', marginTop: '2vh', color: '#d59b4a' }} initial={{ opacity: 0, scale: 1.4, rotate: 0 }} animate={{ opacity: 1, scale: 1, rotate: -5 }} transition={{ delay: 1.8, duration: 0.4 }}>SAMPLE</motion.div>
        <motion.div style={{ marginTop: '4vh', display: 'flex', alignItems: 'baseline', gap: '1.4vw' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}>
          <span className="display-type" style={{ fontSize: '4.2vmin' }}>$8.42</span>
          <span className="mono-copy" style={{ color: 'rgba(244,242,235,.5)' }}>MONTHLY SAMPLE</span>
        </motion.div>
        <p className="body-copy" style={{ width: '38vw', marginTop: '2vh', color: 'rgba(244,242,235,.7)' }}>Illustrative only. No payment is made.</p>
      </div>
      <DashboardFrame size="screen-sm" className="scene9-screen" />
      <motion.div className="route-line" style={{ position: 'absolute', bottom: '12vh', left: '8vw', width: '83vw' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 8.8, ease: 'linear' }} />
    </Scene>
  );
}

export function Scene10() {
  return (
    <Scene tone="scene-porcelain">
      <div style={{ position: 'absolute', left: '8vw', top: '12vh' }}>
        <Eyebrow>08 / Setup status</Eyebrow>
        <h2 className="display-type" style={{ marginTop: '1.6vh', fontSize: '9.1vmin' }}>KNOW WHAT IS READY.</h2>
      </div>
      <div style={{ position: 'absolute', left: '8vw', top: '39vh', width: '36vw' }}>
        <div className="mono-copy accent-violet">ALMOST READY</div>
        <div className="body-copy" style={{ marginTop: '1.4vh', maxWidth: '31vw' }}>Connect Claude and Stripe to enable live agent runs.</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1vmin', marginTop: '3.5vh' }}>
          <span className="progress-rail complete" />
          <span className="progress-line" style={{ width: '10vw' }} />
          <span className="progress-rail" />
          <span className="mono-copy" style={{ marginLeft: '1vw' }}>0 / 2</span>
        </div>
        <div className="mono-copy" style={{ marginTop: '3.3vh', color: '#936c31' }}>LIVE SERVICES NOT CONNECTED</div>
      </div>
      <DashboardFrame size="screen-md" className="scene10-screen" />
      <motion.div className="route-line" style={{ position: 'absolute', left: '8vw', bottom: '11vh', width: '84vw' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.3, duration: 8.4, ease: 'linear' }} />
    </Scene>
  );
}

export function Scene11() {
  const chapters = [
    { n: '01', label: 'ORIENT', left: '8vw', top: '23vh' },
    { n: '02', label: 'FOLLOW A RUN', left: '72vw', top: '35vh' },
    { n: '03', label: 'REVIEW A GATE', left: '12vw', top: '72vh' },
  ];
  return (
    <Scene tone="scene-paper">
      <div style={{ position: 'absolute', left: '7vw', top: '8vh' }}>
        <Eyebrow>09 / Self-guided walkthrough</Eyebrow>
        <h2 className="display-type" style={{ marginTop: '1.4vh', fontSize: '7.7vmin' }}>TAKE THE WALKTHROUGH.</h2>
      </div>
      <DashboardFrame size="screen-lg" className="scene11-screen" />
      {chapters.map(({ n, label, left, top }, index) => (
        <motion.div
          key={n}
          style={{ position: 'absolute', left, top, padding: '1.1vh 1.2vw', background: '#f0efe9', borderLeft: '2px solid #d59b4a', zIndex: 3 }}
          initial={{ opacity: 0, x: index % 2 ? 15 : -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + index * 1.65, duration: 0.5, ease: EASE }}
        >
          <div className="mono-copy accent-violet">{n}</div>
          <div className="stage-label" style={{ marginTop: '.5vh' }}>{label}</div>
        </motion.div>
      ))}
      <motion.p className="body-copy" style={{ position: 'absolute', left: '7vw', bottom: '7vh' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5.5 }}>
        Self-guided walkthroughs. Live intro sessions.
      </motion.p>
      <motion.div className="route-line" style={{ position: 'absolute', right: '8vw', bottom: '9vh', width: '38vw' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 8.8, ease: 'linear' }} />
    </Scene>
  );
}

export function Scene12() {
  return (
    <Scene tone="scene-ink">
      <div style={{ position: 'absolute', left: '8vw', top: '12vh', width: '40vw', zIndex: 2 }}>
        <Eyebrow>Autonomous Agent Hub / a supervised workspace</Eyebrow>
        <motion.h2 className="display-type" style={{ marginTop: '3.7vh', fontSize: '9.4vmin' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6, ease: EASE }}>
          SEE THE WORK.
        </motion.h2>
        <motion.h2 className="display-type" style={{ marginTop: '1.5vh', fontSize: '7.7vmin', color: '#a894e8' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.6, ease: EASE }}>
          GUIDE THE NEXT STEP.
        </motion.h2>
        <motion.div className="body-copy" style={{ marginTop: '3vh', color: 'rgba(244,242,235,.74)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.6 }}>
          A supervised workspace for agent runs.
        </motion.div>
        <motion.div className="mono-copy" style={{ marginTop: '4.2vh', color: '#d59b4a' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }}>
          AUTONOMOUS AGENT HUB
        </motion.div>
      </div>
      <DashboardFrame size="screen-lg" className="scene12-screen" />
      <motion.div
        style={{ position: 'absolute', right: '8vw', top: '18vh', width: '44vw', height: '63vh', border: '1px solid rgba(213,155,74,.7)', pointerEvents: 'none' }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.9, ease: EASE }}
      />
      <motion.div className="route-line" style={{ position: 'absolute', left: '8vw', bottom: '8vh', width: '84vw' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 8.7, ease: 'linear' }} />
    </Scene>
  );
}
