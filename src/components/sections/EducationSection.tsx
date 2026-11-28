import { BookOpen, Compass, Gamepad2, GraduationCap, Lightbulb, MonitorCheck } from 'lucide-react';

interface EducationSectionProps {
  themeMode: 'light' | 'graphite';
}

const EDUCATION_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Ensino e aprendizagem significativa',
    description:
      'Construção de aulas e percursos didáticos que conectam rigor lógico, linguagem acessível e autonomia intelectual.',
  },
  {
    icon: Compass,
    title: 'Atividades pedagógicas autorais',
    description:
      'Roteiros, desafios visuais e situações-problema pensados para respeitar diferentes ritmos de compreensão.',
  },
  {
    icon: Gamepad2,
    title: 'Criação de jogos educacionais',
    description:
      'Gamificação e jogos digitais em que errar faz parte da descoberta e o raciocínio matemático ganha movimento.',
  },
  {
    icon: Lightbulb,
    title: 'Metodologias inovadoras',
    description:
      'Investigação contínua de abordagens ativas, visualizações interativas e recursos digitais aplicados à sala de aula.',
  },
  {
    icon: BookOpen,
    title: 'Formação de estudantes',
    description:
      'Desenvolvimento do pensamento crítico, da paciência analítica e da confiança diante de desafios complexos.',
  },
  {
    icon: MonitorCheck,
    title: 'Tecnologia aplicada à educação',
    description:
      'Uso criativo de softwares, simulações e ferramentas de IA para tornar conceitos abstratos concretos e exploráveis.',
  },
];

export function EducationSection({ themeMode }: EducationSectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="educacao"
      aria-labelledby="education-heading"
      className={`relative border-t px-6 py-24 transition-colors duration-500 sm:px-10 lg:px-16 lg:py-28 ${
        isLight
          ? 'border-[#E5DDD0] bg-[#FAF7F2] text-[#1A1918]'
          : 'border-white/10 bg-[#14171F] text-[#F3F1EC]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <span
              className={`inline-flex items-center rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-wide ${
                isLight ? 'bg-[#C95B00] text-white' : 'bg-[#F59E0B] text-[#14171F]'
              }`}
            >
              Educação & Matemática
            </span>

            <h2
              id="education-heading"
              className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Mais de 20 anos ensinando a pensar com clareza e curiosidade.
            </h2>

            <p
              className={`mt-5 max-w-[65ch] text-base leading-[1.75] sm:text-[17px] ${
                isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
              }`}
            >
              A Matemática nunca foi apenas sobre memorizar procedimentos. Em sala de aula e nos
              projetos digitais, meu foco é transformar conceitos abstratos em descobertas visuais,
              desenvolver o raciocínio lógico e fortalecer a confiança de quem aprende.
            </p>
          </div>

          {/* Calm Geometry Illustration Card */}
          <div className="lg:col-span-5">
            <div
              className={`rounded-3xl border p-6 ${
                isLight
                  ? 'border-[#DDD4C5] bg-[#FFFFFF]'
                  : 'border-white/15 bg-[#1C212C]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-sm font-semibold ${
                    isLight ? 'text-[#1D3557]' : 'text-[#FDBA74]'
                  }`}
                >
                  f(x) = curiosidade × prática
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isLight
                      ? 'bg-[#FAF7F2] text-[#1D3557]'
                      : 'bg-white/10 text-[#E2E8F0]'
                  }`}
                >
                  +20 anos
                </span>
              </div>

              <svg
                viewBox="0 0 360 110"
                className="mt-4 h-24 w-full"
                aria-hidden="true"
                fill="none"
              >
                <line
                  x1="12"
                  y1="88"
                  x2="348"
                  y2="88"
                  stroke={isLight ? '#D4C9B8' : '#334155'}
                  strokeWidth="1.5"
                />
                <line
                  x1="28"
                  y1="14"
                  x2="28"
                  y2="98"
                  stroke={isLight ? '#D4C9B8' : '#334155'}
                  strokeWidth="1.5"
                />
                <path
                  d="M28 84 C 85 82, 118 28, 178 46 C 232 62, 278 20, 342 22"
                  stroke={isLight ? '#1D3557' : '#93C5FD'}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M28 70 Q 130 90, 210 52 T 342 36"
                  stroke={isLight ? '#C95B00' : '#F59E0B'}
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                />
                <circle cx="178" cy="46" r="5" fill={isLight ? '#C95B00' : '#F59E0B'} />
                <circle cx="288" cy="27" r="5" fill={isLight ? '#1D3557' : '#93C5FD'} />
              </svg>

              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                }`}
              >
                Visualização, diálogo e tecnologia a serviço da compreensão real.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {EDUCATION_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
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
                  {pillar.title}
                </h3>

                <p
                  className={`mt-3 text-[15px] leading-[1.7] sm:text-base ${
                    isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                  }`}
                >
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
