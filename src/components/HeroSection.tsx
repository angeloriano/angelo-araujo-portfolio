import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  Grid,
  RotateCcw,
  Sparkles,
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
  reducedMotion: boolean;
  onSelectFocus: (focusId: SceneFocusId) => void;
  onNavigateSection: (sectionId: NavSectionId) => void;
  onToggleWireframe: () => void;
}

export function HeroSection({
  activeFocus,
  wireframe,
  use3D,
  themeMode,
  reducedMotion,
  onSelectFocus,
  onNavigateSection,
  onToggleWireframe,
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
              className={`rounded-3xl p-6 shadow-2xl ${
                isLight
                  ? 'studio-glass-light text-[#2B2927]'
                  : 'studio-glass text-[#F4F2ED]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#233E73] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3 text-[#FF8800]" />
                  {activePreset.subtitle}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectFocus('overview')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    isLight
                      ? 'bg-[#2B2927]/[0.06] text-[#2B2927] hover:bg-[#2B2927]/10'
                      : 'bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  <RotateCcw className="h-3 w-3" />
                  Voltar
                </button>
              </div>

              <h2 className="mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl">
                {activePreset.title}
              </h2>

              <p
                className={`mt-3 text-sm leading-relaxed sm:text-[15px] ${
                  isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                }`}
              >
                {activePreset.description}
              </p>

              <ul
                className={`mt-5 space-y-2 border-t pt-4 ${
                  isLight ? 'border-[#2B2927]/10' : 'border-white/10'
                }`}
              >
                {activePreset.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF8800]" />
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF8800] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#EA7A00]"
                >
                  <span>Explorar seção completa</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('projetos')}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    isLight
                      ? 'border-[#2B2927]/20 text-[#2B2927] hover:bg-[#2B2927]/5'
                      : 'border-white/20 text-white hover:bg-white/10'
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
                className={`hero-reveal max-w-sm text-balance text-[13px] leading-relaxed sm:text-[15px] ${
                  isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                }`}
              >
                “{SITE_IDENTITY.heroQuote}”
              </p>

              <div className="hero-reveal flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateSection('sobre')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#FF8800] px-5 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#EA7A00] active:scale-[0.98] sm:px-6 sm:py-3 sm:text-xs"
                >
                  <span>{SITE_IDENTITY.ctaPrimary}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSection('projetos')}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider transition-all sm:px-6 sm:py-3 sm:text-xs ${
                    isLight
                      ? 'border-[#2B2927]/20 bg-white/65 text-[#2B2927] hover:border-[#2B2927]/40 hover:bg-white'
                      : 'border-white/20 bg-white/[0.05] text-[#F4F2ED] hover:border-white/35 hover:bg-white/10'
                  }`}
                >
                  <span>{SITE_IDENTITY.ctaSecondary}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Clean Centered Mouse Scroll Cue (99% reference parity, leaving rug clean) */}
      <footer className="pointer-events-auto relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-center px-5 pb-6 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => onNavigateSection('sobre')}
          aria-label="Rolar para trajetória"
          className={`flex flex-col items-center gap-0.5 transition-opacity hover:opacity-70 ${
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
        {use3D && (
          <button
            type="button"
            onClick={onToggleWireframe}
            className={`absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold transition-colors sm:right-8 lg:right-12 ${
              wireframe
                ? 'bg-[#233E73] text-white'
                : isLight
                  ? 'bg-[#E9DED0]/85 text-[#2B2927] hover:bg-[#E9DED0]'
                  : 'border border-white/15 bg-[#171C27]/80 text-[#A1A7B4] hover:text-white'
            }`}
          >
            <Grid className="h-3 w-3" />
            <span>{wireframe ? 'Sólido' : 'Wireframe'}</span>
          </button>
        )}
      </footer>
    </div>
  );
}
