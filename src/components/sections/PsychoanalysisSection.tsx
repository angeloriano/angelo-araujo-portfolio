import { Brain, Compass, MessageCircleHeart, Sparkles, Users } from 'lucide-react';

interface PsychoanalysisSectionProps {
  themeMode: 'light' | 'graphite';
}

const HUMAN_THEMES = [
  {
    icon: Brain,
    title: 'Emoções e aprendizagem',
    description:
      'Aprender envolve segurança emocional, lidar com a frustração do erro e construir sentido pessoal para o conhecimento.',
  },
  {
    icon: Users,
    title: 'Relações interpessoais',
    description:
      'Escuta atenta e leitura das dinâmicas humanas orientam tanto a convivência educacional quanto o desenho de interfaces.',
  },
  {
    icon: Compass,
    title: 'Autoconhecimento e escolhas',
    description:
      'Refletir sobre desejos, bloqueios e hábitos abre espaço para decisões mais conscientes na vida e nos estudos.',
  },
  {
    icon: Sparkles,
    title: 'Tecnologia centrada em pessoas',
    description:
      'Sistemas e aplicativos ganham valor quando respeitam a atenção, a clareza cognitiva e a experiência real de quem os usa.',
  },
];

export function PsychoanalysisSection({ themeMode }: PsychoanalysisSectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="psicanalise"
      aria-labelledby="psychoanalysis-heading"
      className={`relative border-t px-6 py-24 transition-colors duration-500 sm:px-10 lg:px-16 lg:py-28 ${
        isLight
          ? 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1A1918]'
          : 'border-white/10 bg-[#1C212C] text-[#F3F1EC]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Narrative */}
          <div className="lg:col-span-5" data-reveal>
            <span
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-wide ${
                isLight ? 'bg-[#1D3557] text-white' : 'bg-[#F59E0B] text-[#14171F]'
              }`}
            >
              <MessageCircleHeart className="h-4 w-4" />
              Psicanálise & Comportamento Humano
            </span>

            <h2
              id="psychoanalysis-heading"
              className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Compreender pessoas antes de construir qualquer solução.
            </h2>

            <div
              className={`mt-6 max-w-[65ch] space-y-5 text-base leading-[1.75] sm:text-[17px] ${
                isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
              }`}
            >
              <p>
                Minha aproximação com a Psicanálise nasce do diálogo constante com a sala de aula e
                com o desenvolvimento humano. Observar como cada indivíduo lida com dúvidas,
                expectativas e vínculos transforma profundamente o modo como ensino e projeto.
              </p>
              <p>
                Antes da tecnologia ou do código, existem pessoas reais com histórias, emoções e
                formas únicas de perceber o mundo. É a partir dessa escuta que desenho experiências
                educacionais e digitais mais respeitosas e acolhedoras.
              </p>
            </div>
          </div>

          {/* 4 Thematic Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7" data-reveal>
            {HUMAN_THEMES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`rounded-3xl border p-7 ${
                    isLight
                      ? 'border-[#DDD4C5] bg-[#FAF7F2]'
                      : 'border-white/15 bg-[#14171F]'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      isLight
                        ? 'bg-[#1D3557]/10 text-[#1D3557]'
                        : 'bg-[#F59E0B]/15 text-[#FDBA74]'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug">
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3 text-[15px] leading-[1.7] sm:text-base ${
                      isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                    }`}
                  >
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
