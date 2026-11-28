import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'angelo-studio-audio';
const AUDIO_BASE = `${import.meta.env.BASE_URL}audio`;

const LUCI_MAX_VOL = 0.24;
const PADS_MAX_VOL = 0.2;

export interface StudioAudioState {
  audioEnabled: boolean;
  isPlaying: boolean;
  needsGesture: boolean;
  toggleAudio: () => void;
  playClick: () => void;
}

/**
 * Manages the studio's ambient music (`luci.ogg` on the 3D desk Hero,
 * crossfading smoothly to `ambient-pads.ogg` when reading editorial sections),
 * browser autoplay-unlock on first gesture, tab-visibility muting, `M` shortcut,
 * and a gentle Web Audio harmonic fallback if a browser cannot decode `.ogg`.
 */
export function useStudioAudio(): StudioAudioState {
  const [audioEnabled, setAudioEnabled] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);

  const luciRef = useRef<HTMLAudioElement | null>(null);
  const padsRef = useRef<HTMLAudioElement | null>(null);
  const clickRef = useRef<HTMLAudioElement | null>(null);

  const audioEnabledRef = useRef(audioEnabled);
  audioEnabledRef.current = audioEnabled;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const volumeMixRef = useRef({ luci: 0, pads: 0 });
  const oggFailedRef = useRef(false);

  // Web Audio fallback state (used only if OGG decoding fails, e.g. older iOS Safari)
  const fallbackCtxRef = useRef<AudioContext | null>(null);
  const fallbackGainRef = useRef<GainNode | null>(null);

  const startWebAudioFallback = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      if (!fallbackCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 620;
        filter.connect(master);
        master.connect(ctx.destination);

        // Warm calm Cmaj9 pad tones
        const freqs = [130.81, 196.0, 246.94, 293.66];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const voiceGain = ctx.createGain();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.value = f;
          voiceGain.gain.value = idx === 0 ? 0.25 : 0.14;
          osc.connect(voiceGain);
          voiceGain.connect(filter);
          osc.start();
        });

        fallbackCtxRef.current = ctx;
        fallbackGainRef.current = master;
      }

      if (fallbackCtxRef.current.state === 'suspended') {
        void fallbackCtxRef.current.resume();
      }
      if (fallbackGainRef.current && fallbackCtxRef.current) {
        fallbackGainRef.current.gain.setTargetAtTime(0.06, fallbackCtxRef.current.currentTime, 0.5);
      }
      setIsPlaying(true);
      setNeedsGesture(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  const attemptPlay = useCallback(async () => {
    if (!audioEnabledRef.current || document.visibilityState === 'hidden') return false;

    if (oggFailedRef.current) {
      return startWebAudioFallback();
    }

    const luci = luciRef.current;
    const pads = padsRef.current;
    if (!luci || !pads) return false;

    try {
      await Promise.all([luci.play(), pads.play()]);
      setIsPlaying(true);
      setNeedsGesture(false);
      return true;
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotSupportedError') {
        oggFailedRef.current = true;
        return startWebAudioFallback();
      }
      setIsPlaying(false);
      setNeedsGesture(true);
      return false;
    }
  }, [startWebAudioFallback]);

  const stopPlayback = useCallback(() => {
    if (luciRef.current) {
      luciRef.current.pause();
    }
    if (padsRef.current) {
      padsRef.current.pause();
    }
    if (fallbackGainRef.current && fallbackCtxRef.current) {
      fallbackGainRef.current.gain.setTargetAtTime(0, fallbackCtxRef.current.currentTime, 0.15);
    }
    volumeMixRef.current = { luci: 0, pads: 0 };
    setIsPlaying(false);
  }, []);

  const playClick = useCallback(() => {
    const click = clickRef.current;
    if (!click) return;
    try {
      click.currentTime = 0;
      click.volume = 0.28;
      void click.play();
    } catch {
      // Ignore blocked or unsupported sound effects
    }
  }, []);

  const toggleAudio = useCallback(() => {
    playClick();

    // If audio is enabled on preference but waiting for first user gesture, start right away
    if (audioEnabledRef.current && !isPlayingRef.current) {
      void attemptPlay();
      return;
    }

    setAudioEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage write restriction
      }
      if (next) {
        setTimeout(() => void attemptPlay(), 0);
      } else {
        setNeedsGesture(false);
        stopPlayback();
      }
      return next;
    });
  }, [attemptPlay, playClick, stopPlayback]);

  // Setup HTMLAudio instances, autoplay unlock listener, tab visibility, M shortcut, and smooth fade loop
  useEffect(() => {
    const luci = new Audio(`${AUDIO_BASE}/luci.ogg`);
    luci.loop = true;
    luci.preload = 'auto';
    luci.volume = 0;

    const pads = new Audio(`${AUDIO_BASE}/ambient-pads.ogg`);
    pads.loop = true;
    pads.preload = 'auto';
    pads.volume = 0;

    const click = new Audio(`${AUDIO_BASE}/click.mp3`);
    click.preload = 'auto';

    const onAudioError = () => {
      oggFailedRef.current = true;
    };
    luci.addEventListener('error', onAudioError);
    pads.addEventListener('error', onAudioError);

    luciRef.current = luci;
    padsRef.current = pads;
    clickRef.current = click;

    // Optimistically try playback if permitted by browser policy
    if (audioEnabledRef.current) {
      void attemptPlay();
    }

    const handleFirstGesture = () => {
      if (audioEnabledRef.current && !isPlayingRef.current) {
        void attemptPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true, capture: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true, capture: true });

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        luci.muted = true;
        pads.muted = true;
        if (fallbackGainRef.current && fallbackCtxRef.current) {
          fallbackGainRef.current.gain.setTargetAtTime(0, fallbackCtxRef.current.currentTime, 0.1);
        }
      } else {
        luci.muted = false;
        pads.muted = false;
        if (audioEnabledRef.current && isPlayingRef.current) {
          if (fallbackGainRef.current && fallbackCtxRef.current) {
            fallbackGainRef.current.gain.setTargetAtTime(0.06, fallbackCtxRef.current.currentTime, 0.4);
          }
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleKeyShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.code === 'KeyM' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        toggleAudio();
      }
    };
    window.addEventListener('keydown', handleKeyShortcut);

    // Smooth crossfade & volume ramp loop
    let rafId = 0;
    const tick = () => {
      if (audioEnabledRef.current && isPlayingRef.current && !oggFailedRef.current) {
        const vh = Math.max(1, window.innerHeight || 900);
        const scrollProgress = Math.min(1, Math.max(0, window.scrollY / (vh * 0.85)));
        const targetLuci = (1 - scrollProgress) * LUCI_MAX_VOL;
        const targetPads = scrollProgress * PADS_MAX_VOL;

        volumeMixRef.current.luci += (targetLuci - volumeMixRef.current.luci) * 0.04;
        volumeMixRef.current.pads += (targetPads - volumeMixRef.current.pads) * 0.04;

        luci.volume = Math.max(0, Math.min(1, volumeMixRef.current.luci));
        pads.volume = Math.max(0, Math.min(1, volumeMixRef.current.pads));
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('keydown', handleKeyShortcut);
      luci.removeEventListener('error', onAudioError);
      pads.removeEventListener('error', onAudioError);
      luci.pause();
      pads.pause();
      if (fallbackCtxRef.current) {
        void fallbackCtxRef.current.close();
        fallbackCtxRef.current = null;
      }
    };
  }, [attemptPlay, toggleAudio]);

  return {
    audioEnabled,
    isPlaying,
    needsGesture,
    toggleAudio,
    playClick,
  };
}
