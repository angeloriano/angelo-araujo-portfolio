import { Compass, Cpu, HeartHandshake, Sigma } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/siteContent';

interface SectionProps {
  themeMode: 'light' | 'graphite';
}

const CONNECTION_NODES = [
  {
    icon: Sigma,
    eyebrow: '01 • Rigor & Clareza',
    title: 'Matemática e Educação',
    text: 'Mais de 20 anos traduzindo abstrações matemáticas em raciocínio acessível, atividades criativas e aprendizagem significativa.',
  },
  {
    icon: HeartHandshake,
    eyebrow: '02 • Escuta & Sentido',
    title: 'Psicanálise e Comportamento',
    text: 'Compreender emoções, vínculos e a forma singular como cada pessoa pensa, hesita, descobre e aprende.',
  },
  {
    icon: Cpu,
    eyebrow: '03 • Construção & Futuro',
    title: 'Tecnologia e IA',
    text: 'Transformar hipóteses pedagógicas e ideias práticas em aplicativos, jogos, sistemas digitais e automações reais.',
  },
];

export function AboutSection({ themeMode }: SectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="sobre"
      className={`relative overflow-hidden rounded-b-[2.5rem] py-20 sm:rounded-b-[3.5rem] sm:py-28 ${
        isLight
          ? 'bg-[#132447] text-[#F4F2ED]'
          : 'border-y border-white/10 bg-[#151B28] text-[#F4F2ED]'
      }`}
    >
      {/* Subtle Architectural Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5" data-reveal>
            <div className="inline-block -rotate-2 bg-[#FF8800] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-sm">
              SOBRE MIM
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Três frentes diferentes, um mesmo propósito humano.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              <p>
                Minha trajetória não foi construída como uma soma de atividades isoladas, mas como um
                diálogo contínuo entre compreender pessoas, organizar conhecimento e criar ferramentas
                que ampliem possibilidades.
              </p>
              <p>
                Ao longo de mais de duas décadas como professor de Matemática, aprendi que ensinar
                exige tanto estrutura lógica quanto sensibilidade para perceber o que acontece além do
                caderno. A aproximação com a Psicanálise aprofundou essa escuta sobre emoções,
                vínculos e processos humanos.
              </p>
              <p>
                Hoje, meu estudo em Inteligência Artificial e desenvolvimento digital leva essa
                experiência para novos formatos: aplicativos, plataformas, automações e jogos
                educacionais desenhados com intenção clara.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <Compass className="h-5 w-5 shrink-0 text-[#FF8800]" />
              <p className="text-xs leading-relaxed text-[#E2E8F0]">
                “{SITE_IDENTITY.positioning}”
              </p>
            </div>
          </div>

          {/* Right Column: Integrated Connection Architecture */}
          <div className="space-y-4 lg:col-span-7" data-reveal>
            <div className="rounded-3xl border border-[#38BDF8]/25 bg-[#0D1933]/80 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                  Arquitetura da Trajetória
                </span>
                <span className="font-mono text-[11px] text-white/60">
                  Educação ↔ Comportamento ↔ Tecnologia
                </span>
              </div>

              <div className="mt-6 grid gap-4">
                {CONNECTION_NODES.map((node, index) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.title}
                      className="group relative flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-[#FF8800]/50 hover:bg-white/[0.06] sm:flex-row sm:items-start sm:gap-5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF8800]/15 text-[#FF8800]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">
                          {node.eyebrow}
                        </div>
                        <h3 className="mt-1 font-display text-lg font-bold text-white">
                          {node.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {node.text}
                        </p>
                      </div>
                      {index < CONNECTION_NODES.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="hidden h-4 w-px bg-gradient-to-b from-[#38BDF8]/60 to-transparent sm:hidden"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
