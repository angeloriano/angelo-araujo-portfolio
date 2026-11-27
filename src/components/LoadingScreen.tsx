import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SITE_IDENTITY } from '@/data/siteContent';

interface LoadingScreenProps {
  isReady: boolean;
  themeMode: 'light' | 'graphite';
}

export function LoadingScreen({ isReady, themeMode }: LoadingScreenProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!isReady || !overlayRef.current) return;

    const tween = gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.65,
      ease: 'power2.out',
      delay: 0.15,
      onComplete: () => setDismissed(true),
    });

    return () => {
      tween.kill();
    };
  }, [isReady]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDismissed(true);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  if (dismissed) return null;

  const isLight = themeMode === 'light';

  return (
    <div
      ref={overlayRef}
      aria-hidden={isReady}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center ${
        isLight ? 'bg-[#F5EFE6] text-[#2B2927]' : 'bg-[#0B0D12] text-[#F4F2ED]'
      }`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF8800] font-display text-xl font-black tracking-tight text-white shadow-lg">
        {SITE_IDENTITY.monogram}
      </div>
      <p className="mt-5 font-display text-sm font-bold uppercase tracking-[0.26em]">
        {SITE_IDENTITY.displayName}
      </p>
      <p
        className={`mt-2 max-w-md text-xs leading-relaxed ${
          isLight ? 'text-[#6B655E]' : 'text-[#A1A7B4]'
        }`}
      >
        {SITE_IDENTITY.positioning}
      </p>
      <div
        className={`mt-6 h-[3px] w-44 overflow-hidden rounded-full ${
          isLight ? 'bg-[#2B2927]/10' : 'bg-white/10'
        }`}
      >
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[#FF8800]" />
      </div>
    </div>
  );
}
