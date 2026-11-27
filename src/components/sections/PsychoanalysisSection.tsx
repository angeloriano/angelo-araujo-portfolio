import { BrainCircuit, Eye, Heart, MessageCircleHeart, Sparkles } from 'lucide-react';

interface SectionProps {
  themeMode: 'light' | 'graphite';
}

const HUMAN_THEMES = [
  {
    icon: Heart,
    title: 'Emoções e aprendizagem',
    text: 'Aprender não é um processo puramente mecânico. Ansiedade, confiança, desejo de saber e acolhimento influenciam diretamente a relação com o conhecimento.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Relações interpessoais',
    text: 'A qualidade da escuta e do diálogo constrói ambientes educacionais e colaborativos onde as pessoas se sentem seguras para experimentar e perguntar.',
  },
  {
    icon: Eye,
    title: 'Autoconhecimento',
    text: 'Observar os próprios padrões emocionais e comportamentais abre espaço para escolhas mais conscientes no estudo, no trabalho e na criação.',
  },
  {
    icon: BrainCircuit,
    title: 'Comportamento e educação',
    text: 'Unir o olhar psicanalítico à prática pedagógica permite enxergar o estudante em sua singularidade, respeitando o tempo e o sentido de cada percurso.',
  },
];

export function PsychoanalysisSection({ themeMode }: SectionProps) {
  const isLight = themeMode === 'light';

  return (
    <section
      id="psicanalise"
      className={`relative py-20 sm:py-28 ${
        isLight ? 'bg-[#F5E8D8] text-[#2B2927]' : 'bg-[#0F131B] text-[#F4F2ED]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Narrative Left */}
          <div className="lg:col-span-5" data-reveal>
            <div className="inline-block -rotate-2 bg-[#FF8800] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              PSICANÁLISE E COMPORTAMENTO
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Antes das fórmulas e das telas, existem pessoas.
            </h2>

            <p
              className={`mt-4 text-sm leading-relaxed sm:text-base ${
                isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
              }`}
            >
              Minha formação e atuação ligadas à Psicanálise ampliam a forma como compreendo o
              desenvolvimento humano. Em vez de olhar apenas para resultados ou métricas, busco
              entender os afetos, as perguntas silenciosas e os processos subjetivos que acompanham
              cada jornada de aprendizagem e transformação.
            </p>

            <div
              className={`mt-6 rounded-3xl border p-5 ${
                isLight
                  ? 'border-[#2B2927]/10 bg-[#FAF0E4]'
                  : 'border-white/10 bg-[#171C27]'
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF8800]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Desenvolvimento Humano</span>
              </div>
              <p
                className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                  isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                }`}
              >
                Essa escuta orienta tanto minha postura como educador quanto o cuidado com a
                experiência humana nas ferramentas digitais que projeto.
              </p>
            </div>
          </div>

          {/* 4 Reflective Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {HUMAN_THEMES.map((theme) => {
              const Icon = theme.icon;
              return (
                <article
                  key={theme.title}
                  data-reveal
                  className={`rounded-3xl border p-6 transition-colors ${
                    isLight
                      ? 'border-[#2B2927]/10 bg-[#FAF0E4] hover:border-[#233E73]/35'
                      : 'border-white/10 bg-[#171C27] hover:border-[#38BDF8]/40'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#233E73] text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{theme.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                    }`}
                  >
                    {theme.text}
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
