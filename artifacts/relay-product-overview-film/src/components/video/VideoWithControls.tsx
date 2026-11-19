import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { ChevronDown, ChevronUp, Pause, Play, Repeat, Volume2, VolumeX } from 'lucide-react';
import VideoTemplate, { SCENE_DURATIONS } from './VideoTemplate';
import { useSceneControls } from './useSceneControls';

const SCENE_DETAILS: Record<string, { title: string; filePath: string }> = {
  welcome: { title: 'Welcome', filePath: 'src/components/video/Scenes.tsx' },
  orientation: { title: 'Orientation', filePath: 'src/components/video/Scenes.tsx' },
  overview: { title: 'Workspace overview', filePath: 'src/components/video/Scenes.tsx' },
  metrics: { title: 'At a glance', filePath: 'src/components/video/Scenes.tsx' },
  workflow: { title: 'Agent workflow', filePath: 'src/components/video/Scenes.tsx' },
  runs: { title: 'Runs', filePath: 'src/components/video/Scenes.tsx' },
  approval: { title: 'Approval gate', filePath: 'src/components/video/Scenes.tsx' },
  decisions: { title: 'Supervised choice', filePath: 'src/components/video/Scenes.tsx' },
  usage: { title: 'Usage', filePath: 'src/components/video/Scenes.tsx' },
  setup: { title: 'Setup status', filePath: 'src/components/video/Scenes.tsx' },
  walkthrough: { title: 'Self-guided walkthrough', filePath: 'src/components/video/Scenes.tsx' },
  close: { title: 'Closing', filePath: 'src/components/video/Scenes.tsx' },
};
const PROGRESS_TICK_MS = 60;

function formatPlaybackTime(durationMs: number) {
  const totalSeconds = Math.max(0, Math.floor(durationMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function announceSceneSelection(index: number, keys: string[]) {
  const key = keys[index];
  const details = SCENE_DETAILS[key];
  if (!details?.filePath) return;
  window.parent.postMessage({
    type: 'REPLIT_VIDEO_SCENE_SELECTED',
    payload: {
      sceneIndex: index,
      sceneCount: keys.length,
      sceneTitle: details.title || key,
      filePath: details.filePath,
      lineNumber: 1,
    },
  }, '*');
}

export default function VideoWithControls() {
  const isIframed = typeof window !== 'undefined' && window.self !== window.top;
  const {
    sceneKeys,
    activeIndex,
    locked,
    paused,
    mountKey,
    tick,
    durations,
    activeDuration,
    activeStartTime,
    totalDuration,
    onSceneChange,
    jumpTo,
    toggleLock,
    togglePause,
  } = useSceneControls(SCENE_DURATIONS);
  const [muted, setMuted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tapPinned, setTapPinned] = useState(false);
  const sensorRef = useRef<HTMLDivElement | null>(null);

  const handleJumpTo = useCallback((index: number) => {
    jumpTo(index);
    announceSceneSelection(index, sceneKeys);
  }, [jumpTo, sceneKeys]);

  useEffect(() => {
    if (!paused) return;
    const frozen = document.getAnimations().filter((animation) => animation.playState === 'running');
    frozen.forEach((animation) => animation.pause());
    return () => frozen.forEach((animation) => animation.play());
  }, [paused]);

  useEffect(() => {
    if (!(collapsed && tapPinned)) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      if (sensorRef.current && !sensorRef.current.contains(event.target as Node)) setTapPinned(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [collapsed, tapPinned]);

  const handlePointerEnter = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') setHovering(true);
  }, []);
  const handlePointerLeave = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') setHovering(false);
  }, []);
  const handlePointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' && collapsed) setTapPinned(true);
  }, [collapsed]);
  const handleToggleCollapsed = useCallback(() => {
    setCollapsed((value) => {
      if (!value) {
        setHovering(false);
        setTapPinned(false);
      }
      return !value;
    });
  }, []);

  if (!isIframed) return <VideoTemplate />;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
      <VideoTemplate
        key={mountKey}
        durations={durations}
        loop
        paused={paused}
        muted={muted}
        onSceneChange={onSceneChange}
      />
      <div
        ref={sensorRef}
        className="video-control-sensor"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
      >
        <div style={{ flex: 1, width: '100%' }} aria-hidden="true" />
        <div className={`video-control-bar ${!(!collapsed || hovering || tapPinned) ? 'is-hidden' : ''}`}>
          <button
            type="button"
            className="video-control-button"
            onClick={togglePause}
            aria-label={paused ? 'Play film' : 'Pause film'}
            title={paused ? 'Play' : 'Pause'}
          >
            {paused ? <Play size={22} /> : <Pause size={22} />}
          </button>
          <button
            type="button"
            className="video-control-button"
            onClick={toggleLock}
            aria-label={locked ? 'Unlock current scene' : 'Loop current scene'}
            aria-pressed={locked}
            title={locked ? 'Scene loop on' : 'Loop scene'}
          >
            <Repeat size={21} />
          </button>
          <button
            type="button"
            className="video-control-button"
            onClick={() => setMuted((value) => !value)}
            aria-label={muted ? 'Unmute film' : 'Mute film'}
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX size={21} /> : <Volume2 size={21} />}
          </button>
          <div className="video-control-divider" />
          <PlaybackStatus
            sceneKeys={sceneKeys}
            activeIndex={activeIndex}
            activeDuration={activeDuration}
            activeStartTime={activeStartTime}
            totalDuration={totalDuration}
            tick={tick}
            paused={paused}
            onJumpTo={handleJumpTo}
          />
          <button
            type="button"
            className="video-control-button"
            onClick={handleToggleCollapsed}
            aria-label={collapsed ? 'Show film controls' : 'Hide film controls'}
            aria-expanded={!collapsed}
          >
            {collapsed ? <ChevronUp size={23} /> : <ChevronDown size={23} />}
          </button>
        </div>
      </div>
    </div>
  );
}

function PlaybackStatus({
  sceneKeys,
  activeIndex,
  activeDuration,
  activeStartTime,
  totalDuration,
  tick,
  paused,
  onJumpTo,
}: {
  sceneKeys: string[];
  activeIndex: number;
  activeDuration: number;
  activeStartTime: number;
  totalDuration: number;
  tick: number;
  paused: boolean;
  onJumpTo: (index: number) => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const elapsedBaseRef = useRef(0);

  useEffect(() => {
    setElapsed(0);
    elapsedBaseRef.current = 0;
  }, [tick]);

  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const id = window.setInterval(() => {
      setElapsed(elapsedBaseRef.current + (performance.now() - startedAt));
    }, PROGRESS_TICK_MS);
    return () => {
      window.clearInterval(id);
      elapsedBaseRef.current += performance.now() - startedAt;
    };
  }, [tick, paused]);

  const progress = activeDuration > 0 ? Math.min(1, elapsed / activeDuration) : 0;
  const totalElapsed = Math.min(totalDuration, activeStartTime + Math.min(elapsed, activeDuration));

  return (
    <>
      <div style={{ display: 'flex', flex: 1, alignItems: 'center', gap: '0.45vmin' }}>
        {sceneKeys.map((key, index) => (
          <button
            key={key}
            className="video-segment"
            onClick={() => onJumpTo(index)}
            aria-label={`Jump to scene ${index + 1}`}
            aria-current={activeIndex === index ? 'true' : undefined}
          >
            <span style={{ width: activeIndex === index ? `${progress * 100}%` : activeIndex > index ? '100%' : '0%' }} />
          </button>
        ))}
      </div>
      <span className="video-control-time" style={{ minWidth: '4ch' }}>{activeIndex + 1}/{sceneKeys.length}</span>
      <div className="video-control-time" role="timer" aria-label={`${formatPlaybackTime(totalElapsed)} of ${formatPlaybackTime(totalDuration)}`}>
        {formatPlaybackTime(totalElapsed)} / {formatPlaybackTime(totalDuration)}
      </div>
    </>
  );
}
