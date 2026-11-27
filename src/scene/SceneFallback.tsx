import { useState } from 'react';
import { BookOpen, BrainCircuit, Cpu, Sparkles } from 'lucide-react';
import type { SceneFocusId } from '@/data/siteContent';

interface SceneFallbackProps {
  activeFocus: SceneFocusId;
  onSelectFocus: (focusId: SceneFocusId) => void;
  reducedMotion?: boolean;
}

/**
 * Interactive layered 2.5D studio illustration fallback for low-power or non-WebGL devices.
 * Preserves brand identity, subtle mouse parallax, and clickable desk pillar zones.
 */
export function SceneFallback({
  activeFocus,
  onSelectFocus,
  reducedMotion = false,
}: SceneFallbackProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setOffset({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0D12]"
    >
      {/* Ambient studio radial lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 66% 42%, rgba(245, 158, 11, 0.16), transparent 46%), radial-gradient(circle at 78% 58%, rgba(56, 189, 248, 0.12), transparent 42%)',
        }}
      />

      {/* Interactive Stylized Studio Scene Composition (Desktop right / Mobile centered) */}
      <div
        className="relative ml-auto mr-4 mt-10 flex w-full max-w-[660px] flex-col items-center px-4 transition-transform duration-300 ease-out md:mr-14 lg:mr-20"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
      >
        <div className="studio-glass relative w-full overflow-hidden rounded-3xl p-6 shadow-studio-card sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-accent" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-secondary">
                Estúdio Interativo • Modo Leve
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-tech-blue">
              <Sparkles className="h-3 w-3" />
              2.5D Responsivo
            </span>
          </div>

          {/* Stylized Architectural Studio SVG Composition */}
          <svg
            viewBox="0 0 640 340"
            className="mx-auto h-auto w-full drop-shadow-2xl"
            role="img"
            aria-label="Ilustração interativa do estúdio de Ângelo Araújo com mesa de trabalho, livros de matemática, caderno de psicanálise e estação de inteligência artificial"
          >
            <defs>
              <linearGradient id="deskTop" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#4A3222" />
                <stop offset="100%" stopColor="#66452F" />
              </linearGradient>
              <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Acoustic slats backdrop */}
            <g opacity="0.35">
              {Array.from({ length: 10 }).map((_, idx) => (
                <rect
                  key={idx}
                  x={60 + idx * 18}
                  y={30}
                  width={9}
                  height={210}
                  rx={3}
                  fill="#4B3424"
                />
              ))}
            </g>

            {/* Lamp glow */}
            <circle cx="135" cy="145" r="95" fill="url(#lampGlow)" />

            {/* Stylized Ângelo Character at Desk */}
            <g transform="translate(260, 58)">
              {/* Chair backrest */}
              <rect x="20" y="34" width="80" height="92" rx="20" fill="#181D27" />
              {/* Sweater torso */}
              <rect x="26" y="72" width="68" height="72" rx="24" fill="#252B37" />
              {/* Amber lapel detail */}
              <circle cx="76" cy="96" r="4" fill="#F59E0B" />
              {/* Head */}
              <rect x="34" y="12" width="52" height="58" rx="22" fill="#D29B7B" />
              {/* Short dark hair */}
              <path
                d="M34 32 C34 12, 86 12, 86 32 L86 24 C86 8, 34 8, 34 24 Z"
                fill="#181A20"
              />
              {/* Trimmed beard */}
              <path
                d="M36 48 Q60 74 84 48 L84 54 Q60 78 36 54 Z"
                fill="#1B1D24"
              />
              {/* Eyes */}
              <circle cx="49" cy="39" r="3.2" fill="#181A20" />
              <circle cx="71" cy="39" r="3.2" fill="#181A20" />
            </g>

            {/* Studio Desk */}
            <rect x="52" y="218" width="536" height="18" rx="8" fill="url(#deskTop)" />
            <rect x="78" y="236" width="12" height="76" rx="4" fill="#1C212C" />
            <rect x="550" y="236" width="12" height="76" rx="4" fill="#1C212C" />

            {/* Left Zone: Books + Lamp + Notebook */}
            <rect x="84" y="198" width="62" height="20" rx="4" fill="#1E3A5F" />
            <rect x="88" y="180" width="54" height="18" rx="4" fill="#2C3E50" />
            <polygon points="115,152 132,166 125,180 105,180 98,166" fill="#F59E0B" />
            <rect x="172" y="206" width="68" height="12" rx="3" fill="#EFE8D8" />

            {/* Right Zone: Laptop + Vertical Display + AI Orb */}
            <rect x="330" y="156" width="102" height="62" rx="6" fill="#161C27" stroke="#38BDF8" strokeOpacity="0.45" />
            <rect x="454" y="128" width="66" height="90" rx="6" fill="#121824" stroke="#F59E0B" strokeOpacity="0.45" />
            <circle cx="552" cy="184" r="16" fill="none" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="552" cy="184" r="6" fill="#38BDF8" />
          </svg>

          {/* Interactive Pillar Buttons */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              {
                id: 'education' as SceneFocusId,
                icon: BookOpen,
                label: 'Educação & Matemática',
                accent: 'text-amber-accent',
              },
              {
                id: 'psychoanalysis' as SceneFocusId,
                icon: BrainCircuit,
                label: 'Psicanálise & Pessoas',
                accent: 'text-amber-glow',
              },
              {
                id: 'technology' as SceneFocusId,
                icon: Cpu,
                label: 'Tecnologia & IA',
                accent: 'text-tech-blue',
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeFocus === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectFocus(active ? 'overview' : item.id)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                    active
                      ? 'border-amber-accent/60 bg-amber-accent/15 text-ink-primary'
                      : 'border-white/10 bg-white/[0.03] text-ink-secondary hover:border-white/20 hover:text-ink-primary'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${item.accent}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
