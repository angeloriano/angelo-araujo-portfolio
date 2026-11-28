import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  Grid,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CAMERA_PRESETS,
  SITE_IDENTITY,
  type NavSectionId,
  type SceneFocusId,
} from '@/data/siteContent';

interface HeroSectionProps {
  activeFocus: SceneFocusId;
  wireframe: boolean;
  use3D: boolean;
  themeMode: 'light' | 'graphite';
  isMusicPlaying: boolean;
  reducedMotion: boolean;
  onSelectFocus: (focusId: SceneFocusId) => void;
  onNavigateSection: (sectionId: NavSectionId) => void;
  onToggleWireframe: () => void;
  onToggleAudio: () => void;
}

export function HeroSection({
  activeFocus,
  wireframe,
  use3D,
  themeMode,
  isMusicPlaying,
  reducedMotion,
  onSelectFocus,
  onNavigateSection,
  onToggleWireframe,
  onToggleAudio,
}: HeroSectionProps) {
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const isLight = themeMode === 'light';

  useEffect(() => {
    if (reducedMotion || !heroCopyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.15,
      });
    }, heroCopyRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activePreset = CAMERA_PRESETS[activeFocus];
  const isFocusedZone = activeFocus !== 'overview';

  const focusToSection: Record<Exclude<SceneFocusId, 'overview'>, NavSectionId> = {
    education: 'educacao',
    psychoanalysis: 'psicanalise',
    technology: 'tecnologia',
  };

  return (
    <div className="pointer-events-none relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden">
      {/* Subtle Top Readability Veil on Mobile Portrait Only */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[55%] sm:hidden"
        style={{
          background: isLight
            ? 'linear-gradient(180deg, rgba(245,239,230,0.92) 0%, rgba(245,239,230,0.72) 65%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(18,22,32,0.92) 0%, rgba(18,22,32,0.72) 65%, transparent 100%)',
        }}
      />

      {/* Top Spacer */}
      <div className="h-16 sm:h-24" />

      {/* Left Hero Composition (99% Reference Hero.vue Alignment) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 items-start px-5 pt-2 sm:items-center sm:px-8 sm:pt-0 lg:px-16">
        <div
          ref={heroCopyRef}
          className={`pointer-events-auto w-full ${
            isFocusedZone ? 'max-w-sm lg:max-w-md' : 'max-w-[390px] lg:max-w-[440px]'
          } sm:pb-12`}
        >
          {isFocusedZone ? (
            <div
              className={`rounded-3xl p-6 sm:p-7 shadow-2xl ${
                isLight
                  ? 'studio-glass-light text-[#1A1918]'
                  : 'studio-glass text-[#F3F1EC]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D3557] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                  <Sparkles className="h-3.5 w-3.5 text-[#FDBA74]" />
                  {activePreset.subtitle}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectFocus('overview')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    isLight
                      ? 'bg-[#1A1918]/[0.08] text-[#1A1918] hover:bg-[#1A1918]/[0.14]'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Voltar
                </button>
              </div>

              <h2 className="mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl">
                {activePreset.title}
              </h2>

              <p
                className={`mt-3 text-base leading-[1.7] sm:text-[17px] ${
                  isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                }`}
              >
                {activePreset.description}
              </p>

              <ul
                className={`mt-5 space-y-2.5 border-t pt-4 ${
                  isLight ? 'border-[#1A1918]/15' : 'border-white/15'
                }`}
              >
                {activePreset.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[15px] font-medium sm:text-base">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#C95B00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigateSection(
                      focusToSection[activeFocus as Exclude<SceneFocusId, 'overview'>]
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#C95B00] px-5 py-3 text-sm font-bold tracking-wide text-white transition-all hover:bg-[#B04F00]"
                >
                  <span>Explorar seção completa</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('projetos')}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-3 text-sm font-bold tracking-wide transition-colors ${
                    isLight
                      ? 'border-[#1A1918]/30 text-[#1A1918] hover:bg-[#1A1918]/[0.06]'
                      : 'border-white/30 text-white hover:bg-white/10'
                  }`}
                >
                  <span>Ver projetos</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {/* Stacked 900-weight Urbanist Headline + Tilted -5deg Navy Badge */}
              <div className="hero-reveal relative inline-block">
                <h1
                  className={`font-display text-[3.15rem] font-black leading-[0.94] tracking-[0.01em] sm:text-7xl lg:text-[5.25rem] ${
                    isLight ? 'text-[#2B2927]' : 'text-[#F4F2ED]'
                  }`}
                >
                  <span className="block">{SITE_IDENTITY.firstName}</span>
                  <span className="block">{SITE_IDENTITY.lastName}</span>
                </h1>

                <div className="mt-2 inline-block -rotate-[5deg] bg-[#233E73] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-md sm:ml-20 sm:px-3.5 sm:py-1.5 sm:text-xs">
                  {SITE_IDENTITY.badge}
                </div>
              </div>

              <p
                className={`hero-reveal max-w-md text-balance text-[15px] font-medium leading-[1.68] sm:text-[17px] ${
                  isLight ? 'text-[#2B2927]' : 'text-[#E5E7EB]'
                }`}
              >
                “{SITE_IDENTITY.heroQuote}”
              </p>

              <div className="hero-reveal flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigateSection('sobre')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#C95B00] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#B04F00] active:scale-[0.98] sm:text-[13px]"
                >
                  <span>{SITE_IDENTITY.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSection('projetos')}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider transition-all sm:text-[13px] ${
                    isLight
                      ? 'border-[#1D3557]/30 bg-white/85 text-[#1A1918] hover:border-[#1D3557] hover:bg-white'
                      : 'border-white/30 bg-[#1B202C] text-[#F3F1EC] hover:border-white/55 hover:bg-[#232A39]'
                  }`}
                >
                  <span>{SITE_IDENTITY.ctaSecondary}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Controls: Audio pill left, Scroll cue center, Wireframe right */}
      <footer className="pointer-events-auto relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-3 items-end px-4 pb-5 sm:px-8 sm:pb-6 lg:px-12">
        <div className="justify-self-start">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={isMusicPlaying}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold shadow-sm transition-colors ${
              isMusicPlaying
                ? 'bg-[#C95B00] text-white hover:bg-[#B04F00]'
                : isLight
                  ? 'border border-[#1A1918]/15 bg-[#FAF7F2]/95 text-[#1A1918] hover:bg-[#EFE8DC]'
                  : 'border border-white/20 bg-[#1B202C]/90 text-[#F3F1EC] hover:border-white/40'
            }`}
          >
            {isMusicPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="sm:hidden">{isMusicPlaying ? 'Som' : 'Música'}</span>
            <span className="hidden sm:inline">{isMusicPlaying ? 'Música ativa' : 'Ouvir música'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigateSection('sobre')}
          aria-label="Rolar para trajetória"
          className={`flex flex-col items-center gap-0.5 justify-self-center transition-opacity hover:opacity-70 ${
            isLight ? 'text-[#2B2927]' : 'text-[#F4F2ED]'
          }`}
        >
          <div
            className={`flex h-7 w-4 items-start justify-center rounded-full border-2 pt-1 ${
              isLight ? 'border-[#2B2927]/80' : 'border-[#F4F2ED]/80'
            }`}
          >
            <span
              className={`h-1.5 w-0.5 rounded-full ${
                isLight ? 'bg-[#2B2927]' : 'bg-[#F4F2ED]'
              }`}
            />
          </div>
          <ChevronDown className="h-3.5 w-3.5 opacity-80" />
        </button>

        {/* Discreet Wireframe Inspection Toggle on far bottom-right */}
        <div className="justify-self-end">
          {use3D && (
            <button
              type="button"
              onClick={onToggleWireframe}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                wireframe
                  ? 'bg-[#1D3557] text-white'
                  : isLight
                    ? 'border border-[#1A1918]/15 bg-[#FAF7F2]/90 text-[#1A1918] hover:bg-[#EFE8DC]'
                    : 'border border-white/20 bg-[#1B202C]/85 text-[#E5E7EB] hover:text-white'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>{wireframe ? 'Sólido' : 'Wireframe'}</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
