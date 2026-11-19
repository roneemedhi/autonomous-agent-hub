import { useEffect, useRef, type ComponentType } from 'react';
import {
  VideoCanvas,
  type VideoAspectRatio,
  useVideoAudio,
  useVideoPlayer,
} from '@/lib/video';
import { AnimatePresence, motion } from 'framer-motion';

import {
  Scene1,
  Scene2,
  Scene3,
  Scene4,
  Scene5,
  Scene6,
  Scene7,
  Scene8,
  Scene9,
  Scene10,
  Scene11,
  Scene12,
} from './Scenes';

export const SCENE_DURATIONS = {
  welcome: 10000,
  orientation: 10000,
  overview: 10000,
  metrics: 10000,
  workflow: 10000,
  runs: 10000,
  approval: 10000,
  decisions: 10000,
  usage: 10000,
  setup: 10000,
  walkthrough: 10000,
  close: 10000,
};

const VIDEO_ASPECT_RATIO: VideoAspectRatio = '16:9';
const SCENE_COMPONENTS: Record<string, ComponentType> = {
  welcome: Scene1,
  orientation: Scene2,
  overview: Scene3,
  metrics: Scene4,
  workflow: Scene5,
  runs: Scene6,
  approval: Scene7,
  decisions: Scene8,
  usage: Scene9,
  setup: Scene10,
  walkthrough: Scene11,
  close: Scene12,
};
const SCENE_START_SEC: Record<string, number> = (() => {
  const offsets: Record<string, number> = {};
  let elapsedMs = 0;
  for (const [key, duration] of Object.entries(SCENE_DURATIONS)) {
    offsets[key] = elapsedMs / 1000;
    elapsedMs += duration;
  }
  return offsets;
})();
const AUDIO_SEEK_EPSILON_SEC = 0.18;

type VideoTemplateProps = {
  durations?: Record<string, number>;
  loop?: boolean;
  paused?: boolean;
  muted?: boolean;
  onSceneChange?: (sceneKey: string) => void;
};

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  paused = false,
  muted = false,
  onSceneChange,
}: VideoTemplateProps = {}) {
  const { currentSceneKey } = useVideoPlayer({ durations, loop, paused });
  const audioState = useVideoAudio();
  const effectivePaused = paused || audioState.paused;
  const effectiveMuted = muted || audioState.muted;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastSceneKeyRef = useRef<string | null>(null);
  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '');
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];
  const canonicalSceneIndex = Math.max(0, Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey));

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 1;
    if (effectivePaused) {
      audio.pause();
      return;
    }
    if (lastSceneKeyRef.current !== currentSceneKey) {
      lastSceneKeyRef.current = currentSceneKey;
      const targetTime = SCENE_START_SEC[baseSceneKey] ?? 0;
      if (Math.abs(audio.currentTime - targetTime) > AUDIO_SEEK_EPSILON_SEC) {
        audio.currentTime = targetTime;
      }
    }
    audio.play().catch(() => {});
  }, [currentSceneKey, baseSceneKey, effectiveMuted, effectivePaused]);

  return (
    <VideoCanvas
      aspectRatio={VIDEO_ASPECT_RATIO}
      style={{ backgroundColor: 'var(--color-bg-dark)' }}
    >
      <AnimatePresence mode="sync">
        {SceneComponent && <SceneComponent key={currentSceneKey} />}
      </AnimatePresence>
      <div className="global-route-track" aria-hidden="true">
        <motion.div
          className="global-route-dot"
          initial={false}
          animate={{ x: `${(canonicalSceneIndex / (Object.keys(SCENE_DURATIONS).length - 1)) * 84}vw` }}
          transition={{ type: 'spring', stiffness: 155, damping: 24 }}
        />
      </div>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/composite_audio.mp3`}
        preload="auto"
        autoPlay
        muted={effectiveMuted}
      />
    </VideoCanvas>
  );
}
