import { BookOpen, Gamepad2, GraduationCap, Layers, Lightbulb, MonitorSmartphone } from 'lucide-react';

interface SectionProps {
  themeMode: 'light' | 'graphite';
}

const EDUCATION_PILLARS = [
  {
    icon: BookOpen,
    title: 'Ensino e Aprendizagem',
    description:
      'Mais de 20 anos acompanhando estudantes, transformando conceitos abstratos em raciocínio claro e aplicável.',
  },
  {
    icon: Layers,
    title: 'Atividades Pedagógicas',
    description:
      'Construção de roteiros, sequências didáticas e desafios graduais respeitando o ritmo de descoberta de cada turma.',
  },
  {
    icon: Gamepad2,
    title: 'Jogos Educacionais',
    description:
      'Criação de experiências lúdicas e interativas que estimulam cálculo mental, estratégia e envolvimento genuíno.',
  },
  {
    icon: Lightbulb,
    title: 'Metodologias Inovadoras',
    description:
      'Experimentação constante com novas abordagens para tornar a sala de aula um ambiente ativo e investigativo.',
  },
  {
    icon: GraduationCap,
    title: 'Formação de Estudantes',
    description:
      'Apoio ao desenvolvimento da autonomia intelectual, da confiança diante do erro e do gosto por resolver problemas.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Tecnologia na Educação',
    description:
      'Uso criativo de interfaces digitais e Inteligência Artificial como extensões pedagógicas dentro e fora da aula.',
  },
];

export function EducationSection({ themeMode }: SectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="educacao"
      className={`relative py-20 sm:py-28 ${
        isLight ? 'bg-[#FAF0E4] text-[#2B2927]' : 'bg-[#121620] text-[#F4F2ED]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Header Row with Subtle Mathematical Motif */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <div className="inline-block -rotate-2 bg-[#233E73] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              EDUCAÇÃO E MATEMÁTICA
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Mais de 20 anos ensinando a pensar com clareza e curiosidade.
            </h2>
            <p
              className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
                isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
              }`}
            >
              A Matemática é uma linguagem para organizar o pensamento e enxergar padrões no mundo.
              Em mais de duas décadas de docência, meu foco sempre foi unir rigor conceitual,
              criatividade didática e recursos digitais que tornam o aprendizado vivo.
            </p>
          </div>

          {/* Clean Geometric Mathematical SVG Motif */}
          <div className="lg:col-span-5">
            <div
              className={`relative overflow-hidden rounded-3xl border p-5 ${
                isLight
                  ? 'border-[#2B2927]/10 bg-[#F5E8D8]'
                  : 'border-white/10 bg-[#181D29]'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider opacity-75">
                <span>f(x) = padrões • raciocínio</span>
                <span className="text-[#FF8800]">+20 anos</span>
              </div>
              <svg
                viewBox="0 0 360 110"
                className="mt-3 h-24 w-full"
                aria-hidden="true"
              >
                {/* Axes */}
                <line
                  x1="12"
                  y1="55"
                  x2="348"
                  y2="55"
                  stroke="currentColor"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                />
                <line
                  x1="180"
                  y1="10"
                  x2="180"
                  y2="100"
                  stroke="currentColor"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                />
                {/* Harmonic wave */}
                <path
                  d="M 16 55 Q 58 10, 98 55 T 180 55 T 262 55 T 344 55"
                  fill="none"
                  stroke="#FF8800"
                  strokeWidth="2.5"
                />
                {/* Geometric golden circle & triangle */}
                <circle
                  cx="262"
                  cy="55"
                  r="24"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle cx="98" cy="55" r="4.5" fill="#FF8800" />
                <circle cx="262" cy="55" r="4.5" fill="#38BDF8" />
              </svg>
              <div className="mt-1 flex items-center justify-between font-mono text-[11px]">
                <span className={isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'}>
                  e^(iπ) + 1 = 0
                </span>
                <span className={`font-semibold ${isLight ? 'text-[#233E73]' : 'text-[#38BDF8]'}`}>
                  φ ≈ 1,618
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Pedagogical Pillars Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EDUCATION_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                data-reveal
                className={`group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isLight
                    ? 'border-[#2B2927]/10 bg-white/75 hover:border-[#FF8800]/50 hover:shadow-lg'
                    : 'border-white/10 bg-[#171C27] hover:border-[#FF8800]/45'
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF8800]/15 text-[#FF8800] transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                  }`}
                >
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
