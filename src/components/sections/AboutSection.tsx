import { Compass, HeartHandshake, Sparkles } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/siteContent';

interface AboutSectionProps {
  themeMode: 'light' | 'graphite';
}

const SYNTHESIS_PILLARS = [
  {
    icon: Compass,
    title: 'Educação & Matemática',
    description:
      'Mais de duas décadas em sala de aula transformando raciocínio abstrato em clareza, lógica e confiança para estudantes.',
  },
  {
    icon: HeartHandshake,
    title: 'Psicanálise & Escuta',
    description:
      'Formação e estudo contínuo do comportamento humano, das emoções e das relações que atravessam qualquer processo de aprendizagem.',
  },
  {
    icon: Sparkles,
    title: 'Tecnologia & IA',
    description:
      'Pesquisa aplicada e criação de aplicativos, jogos educacionais, sites e soluções digitais que ampliam a capacidade humana.',
  },
];

export function AboutSection({ themeMode }: AboutSectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className={`relative border-t px-6 py-24 transition-colors duration-500 sm:px-10 lg:px-16 lg:py-28 ${
        isLight
          ? 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1A1918]'
          : 'border-white/10 bg-[#1C212C] text-[#F3F1EC]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7" data-reveal>
            <span
              className={`inline-flex items-center rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-wide ${
                isLight
                  ? 'bg-[#1D3557] text-white'
                  : 'bg-[#F59E0B] text-[#14171F]'
              }`}
            >
              Sobre mim
            </span>

            <h2
              id="about-heading"
              className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Uma trajetória guiada por três perguntas que se completam.
            </h2>

            <div
              className={`mt-7 max-w-[65ch] space-y-5 text-base leading-[1.75] sm:text-[17px] ${
                isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
              }`}
            >
              <p>
                Ao longo de mais de 20 anos como professor de Matemática, aprendi que ensinar vai
                muito além de demonstrar fórmulas no quadro. Cada estudante traz uma história, um
                ritmo cognitivo e uma relação própria com o erro, a dúvida e a descoberta.
              </p>
              <p>
                Essa percepção me levou à Psicanálise e ao estudo do comportamento humano:
                compreender o que motiva, bloqueia ou desperta a curiosidade das pessoas tornou-se
                tão essencial quanto o rigor lógico da Matemática.
              </p>
              <p>
                Hoje, uno essa base à tecnologia e à Inteligência Artificial — criando aplicativos,
                sistemas, sites e jogos educacionais que traduzem conhecimento complexo em
                experiências acessíveis, humanas e significativas.
              </p>
            </div>

            <blockquote
              className={`mt-8 rounded-2xl border-l-4 p-6 ${
                isLight
                  ? 'border-[#C95B00] bg-[#FAF7F2] text-[#1A1918]'
                  : 'border-[#F59E0B] bg-[#14171F] text-[#F3F1EC]'
              }`}
            >
              <p className="font-display text-lg font-bold leading-relaxed sm:text-xl">
                “{SITE_IDENTITY.positioning}”
              </p>
            </blockquote>
          </div>

          {/* Connection Card Column */}
          <div className="lg:col-span-5" data-reveal>
            <div
              className={`rounded-3xl border p-7 sm:p-8 ${
                isLight
                  ? 'border-[#DDD4C5] bg-[#FAF7F2]'
                  : 'border-white/15 bg-[#14171F]'
              }`}
            >
              <p
                className={`text-sm font-bold uppercase tracking-[0.08em] ${
                  isLight ? 'text-[#1D3557]' : 'text-[#FDBA74]'
                }`}
              >
                Como essas áreas se conectam
              </p>

              <div className="mt-6 space-y-6">
                {SYNTHESIS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className={`flex items-start gap-4 border-b pb-5 last:border-b-0 last:pb-0 ${
                        isLight ? 'border-[#E5DDD0]' : 'border-white/10'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          isLight
                            ? 'bg-[#C95B00]/12 text-[#A64800]'
                            : 'bg-[#F59E0B]/15 text-[#FDBA74]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold">{pillar.title}</h3>
                        <p
                          className={`mt-1.5 text-[15px] leading-[1.7] sm:text-base ${
                            isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                          }`}
                        >
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className={`mt-7 grid grid-cols-2 gap-4 rounded-2xl p-5 ${
                  isLight
                    ? 'bg-[#1D3557] text-white'
                    : 'bg-[#232A38] text-[#F3F1EC]'
                }`}
              >
                <div>
                  <p className="font-display text-3xl font-black text-[#FDBA74]">+20 anos</p>
                  <p className="mt-1 text-sm font-medium text-[#E2E8F0]">
                    Ensinando Matemática e formando alunos
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-black text-white">3 eixos</p>
                  <p className="mt-1 text-sm font-medium text-[#E2E8F0]">
                    Educação, Psicanálise e Tecnologia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
