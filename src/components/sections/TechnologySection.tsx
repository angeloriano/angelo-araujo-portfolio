import { Bot, Blocks, Code2, Cpu, Gamepad2, Layers, Workflow } from 'lucide-react';

interface TechnologySectionProps {
  themeMode: 'light' | 'graphite';
}

const TECH_CAPABILITIES = [
  {
    icon: Bot,
    title: 'Aplicativos com Inteligência Artificial',
    description:
      'Prototipagem e construção de aplicações assistidas por modelos de IA focadas em clareza, produtividade e aprendizado.',
  },
  {
    icon: Code2,
    title: 'Sites e plataformas digitais',
    description:
      'Interfaces responsivas, acessíveis e estruturadas para apresentar ideias, projetos e experiências educacionais na web.',
  },
  {
    icon: Gamepad2,
    title: 'Desenvolvimento de jogos',
    description:
      'Jogos digitais e interativos voltados à Matemática, à lógica e ao raciocínio lúdico.',
  },
  {
    icon: Workflow,
    title: 'Automação e fluxos inteligentes',
    description:
      'Organização de processos e ferramentas digitais para reduzir atritos operacionais e ganhar tempo criativo.',
  },
  {
    icon: Blocks,
    title: 'No-code, low-code e vibecoding',
    description:
      'Combinação pragmática de plataformas visuais, geração assistida por IA e engenharia web para tirar ideias do papel rapidamente.',
  },
  {
    icon: Cpu,
    title: 'Experimentação com modelos de IA',
    description:
      'Estudo contínuo de prompts, fluxos agentivos, visão computacional e usos éticos da IA aplicada à educação.',
  },
];

export function TechnologySection({ themeMode }: TechnologySectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="tecnologia"
      aria-labelledby="technology-heading"
      className={`relative border-t px-6 py-24 transition-colors duration-500 sm:px-10 lg:px-16 lg:py-28 ${
        isLight
          ? 'border-[#E5DDD0] bg-[#F3EEE5] text-[#1A1918]'
          : 'border-white/10 bg-[#14171F] text-[#F3F1EC]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center" data-reveal>
          {/* Copy Column */}
          <div className="lg:col-span-6">
            <span
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-wide ${
                isLight ? 'bg-[#1D3557] text-white' : 'bg-[#F59E0B] text-[#14171F]'
              }`}
            >
              <Layers className="h-4 w-4" />
              Tecnologia & Inteligência Artificial
            </span>

            <h2
              id="technology-heading"
              className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Da curiosidade sobre IA à criação de produtos digitais reais.
            </h2>

            <p
              className={`mt-5 max-w-[65ch] text-base leading-[1.75] sm:text-[17px] ${
                isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
              }`}
            >
              Como estudioso de Inteligência Artificial e criador de soluções digitais, exploro o
              encontro entre linguagem natural, programação e design de interfaces para transformar
              problemas cotidianos e pedagógicos em ferramentas úteis.
            </p>
          </div>

          {/* High-Contrast Calm Architecture Card */}
          <div className="lg:col-span-6">
            <div
              className={`overflow-hidden rounded-3xl border shadow-sm ${
                isLight
                  ? 'border-[#1D3557]/20 bg-[#1B2436] text-[#F8FAFC]'
                  : 'border-white/15 bg-[#1C212C] text-[#F3F1EC]'
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#F87171]" />
                  <span className="h-3 w-3 rounded-full bg-[#FBBF24]" />
                  <span className="h-3 w-3 rounded-full bg-[#34D399]" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#E2E8F0]">
                  angelo-studio.ts
                </span>
              </div>

              <pre className="overflow-x-auto p-6 font-mono text-sm leading-[1.8] text-[#F1F5F9]">
                <code>
                  {`const angeloStudio = {
  base: "Matemática & Pedagogia (+20 anos)",
  lente: "Psicanálise e comportamento humano",
  ferramentas: ["IA", "Apps Web", "Jogos", "Automação"],
  proposito: "Conhecimento acessível e útil",
};`}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* 6 Capabilities Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {TECH_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article
                key={cap.title}
                className={`rounded-3xl border p-7 transition-shadow duration-300 ${
                  isLight
                    ? 'border-[#DDD4C5] bg-[#FFFFFF] hover:shadow-md'
                    : 'border-white/15 bg-[#1C212C] hover:border-white/25'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    isLight
                      ? 'bg-[#C95B00]/12 text-[#A64800]'
                      : 'bg-[#F59E0B]/15 text-[#FDBA74]'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug">
                  {cap.title}
                </h3>

                <p
                  className={`mt-3 text-[15px] leading-[1.7] sm:text-base ${
                    isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                  }`}
                >
                  {cap.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
