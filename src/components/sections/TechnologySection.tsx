import { Bot, Code2, Cpu, Gamepad2, Globe, Sparkles, Workflow, Blocks } from 'lucide-react';

interface SectionProps {
  themeMode: 'light' | 'graphite';
}

const TECH_CAPABILITIES = [
  {
    icon: Bot,
    title: 'Aplicativos com IA',
    detail: 'Assistentes inteligentes, interfaces conversacionais e fluxos orientados a contexto.',
  },
  {
    icon: Globe,
    title: 'Sites e Plataformas',
    detail: 'Produtos web responsivos, portais interativos e sistemas completos no navegador.',
  },
  {
    icon: Gamepad2,
    title: 'Jogos Digitais',
    detail: 'Jogos educativos em 2D e 3D com foco em engajamento, ritmo e aprendizagem.',
  },
  {
    icon: Workflow,
    title: 'Automação de Processos',
    detail: 'Redução de atrito operacional com fluxos inteligentes para gestão e rotina.',
  },
  {
    icon: Blocks,
    title: 'No-Code & Low-Code',
    detail: 'Prototipação ágil e validação rápida unindo ferramentas modernas e código.',
  },
  {
    icon: Cpu,
    title: 'Modelos de IA',
    detail: 'Experimentação contínua com prompts, arquiteturas de raciocínio e geração assistida.',
  },
];

export function TechnologySection({ themeMode }: SectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="tecnologia"
      className={`relative overflow-hidden py-20 sm:py-28 ${
        isLight ? 'bg-[#121620] text-[#F4F2ED]' : 'bg-[#0B0D12] text-[#F4F2ED]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Highlight Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center" data-reveal>
          <div className="lg:col-span-6">
            <div className="inline-block -rotate-2 bg-[#38BDF8] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B0D12]">
              TECNOLOGIA E INTELIGÊNCIA ARTIFICIAL
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Transformando estudo de IA em aplicativos, jogos e sistemas reais.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A7B4] sm:text-base">
              Como pesquisador e criador de soluções digitais, exploro o potencial da Inteligência
              Artificial, do desenvolvimento web e de ferramentas ágeis para tirar projetos do papel
              — conectando tecnologia à educação, à segurança e à produtividade.
            </p>
          </div>

          {/* Interactive Code & Neural Architecture Visual Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-[#171C27] p-5 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF8800]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                  <span className="ml-1 font-mono text-[11px] text-[#A1A7B4]">
                    angelo-lab • ai-builder.ts
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                  <Sparkles className="h-3 w-3" />
                  Em experimentação contínua
                </span>
              </div>

              <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-[#E2E8F0]">
                <code>
                  <span className="text-[#38BDF8]">const</span>{' '}
                  <span className="text-[#FBBF24]">estudioAngelo</span> = {'{\n'}
                  {'  '}pilares: [<span className="text-[#34D399]">"Educação"</span>,{' '}
                  <span className="text-[#34D399]">"Comportamento"</span>,{' '}
                  <span className="text-[#34D399]">"IA"</span>],{'\n'}
                  {'  '}entregas: [<span className="text-[#FF8800]">"Apps"</span>,{' '}
                  <span className="text-[#FF8800]">"Jogos 3D"</span>,{' '}
                  <span className="text-[#FF8800]">"Sistemas Web"</span>],{'\n'}
                  {'  '}proposito: <span className="text-[#CBD5E1]">"Tecnologia a serviço do humano"</span>{'\n'}
                  {'}'};
                </code>
              </pre>

              <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4 font-mono text-[11px]">
                <div className="rounded-xl bg-white/[0.04] p-2.5">
                  <div className="text-[#38BDF8]">Educação</div>
                  <div className="mt-0.5 font-semibold text-white">Jogos & Tutores</div>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-2.5">
                  <div className="text-[#FF8800]">Produtividade</div>
                  <div className="mt-0.5 font-semibold text-white">Workspaces & SaaS</div>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-2.5">
                  <div className="text-[#34D399]">Segurança</div>
                  <div className="mt-0.5 font-semibold text-white">Análise com IA</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                data-reveal
                className="group rounded-3xl border border-white/10 bg-[#161B25] p-6 transition-all hover:border-[#38BDF8]/45 hover:bg-[#1A202D]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Code2 className="h-4 w-4 text-white/20 transition-colors group-hover:text-[#FF8800]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A7B4]">{cap.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
