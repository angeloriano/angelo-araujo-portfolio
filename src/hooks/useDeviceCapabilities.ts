import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  supportsWebGL: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  isLowPower: boolean;
  dpr: [number, number];
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(() => {
    if (typeof window === 'undefined') {
      return {
        supportsWebGL: true,
        prefersReducedMotion: false,
        isMobile: false,
        isLowPower: false,
        dpr: [1, 1.75],
      };
    }

    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;
    const isLowPower = cores <= 2 || memory <= 2;

    return {
      supportsWebGL: detectWebGLSupport(),
      prefersReducedMotion,
      isMobile,
      isLowPower,
      dpr: isMobile || isLowPower ? [1, 1.35] : [1, 1.85],
    };
  });

  useEffect(() => {
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency || 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;
      const isLowPower = cores <= 2 || memory <= 2;

      setCapabilities((prev) => ({
        ...prev,
        isMobile,
        prefersReducedMotion: mediaMotion.matches,
        isLowPower,
        dpr: isMobile || isLowPower ? [1, 1.35] : [1, 1.85],
      }));
    };

    window.addEventListener('resize', update);
    mediaMotion.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      mediaMotion.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
