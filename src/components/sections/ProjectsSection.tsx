import { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Compass,
  Gamepad2,
  Globe,
  Languages,
  LayoutGrid,
  Printer,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/projectsData';

interface SectionProps {
  themeMode: 'light' | 'graphite';
}

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const motifConfig = {
    flight: {
      gradient: 'from-[#FF8800] via-[#F59E0B] to-[#1E3A5F]',
      icon: Compass,
      tag: '3D Math Flight',
    },
    magic: {
      gradient: 'from-[#233E73] via-[#3B5998] to-[#FF8800]',
      icon: Gamepad2,
      tag: 'Math Arena & Duelos',
    },
    language: {
      gradient: 'from-[#16A34A] via-[#22C55E] to-[#1E3A5F]',
      icon: Languages,
      tag: 'Prática de Idiomas',
    },
    guardian: {
      gradient: 'from-[#0F172A] via-[#1E3A5F] to-[#38BDF8]',
      icon: Bot,
      tag: 'Tutor IA Educacional',
    },
    workspace: {
      gradient: 'from-[#1E293B] via-[#233E73] to-[#38BDF8]',
      icon: LayoutGrid,
      tag: 'Workspace & Wikis IA',
    },
    print: {
      gradient: 'from-[#9A3412] via-[#EA580C] to-[#F59E0B]',
      icon: Printer,
      tag: 'SaaS • Kanban & PIX',
    },
    shield: {
      gradient: 'from-[#0B0D12] via-[#162436] to-[#38BDF8]',
      icon: ShieldCheck,
      tag: 'Análise de Ameaças IA',
    },
  }[project.visualMotif];

  const Icon = motifConfig.icon;

  return (
    <div
      className={`relative flex h-44 w-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${motifConfig.gradient} p-5 text-white`}
    >
      {/* Subtle geometric pattern overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.45) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-black/25 px-3 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm">
          <Sparkles className="h-3 w-3" />
          {motifConfig.tag}
        </span>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/75">
            {project.category}
          </div>
          <div className="mt-0.5 font-display text-xl font-bold leading-tight">
            {project.name}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-7 w-7 text-white" />
      </div>
    </div>
  );
}

export function ProjectsSection({ themeMode }: SectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');
  const isLight = themeMode === 'light';

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projetos"
      className={`relative rounded-b-[2.5rem] py-20 sm:rounded-b-[3.5rem] sm:py-28 ${
        isLight ? 'bg-[#FAF0E4] text-[#2B2927]' : 'bg-[#121620] text-[#F4F2ED]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal>
          <div>
            <div className="inline-block -rotate-2 bg-[#233E73] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              PORTFÓLIO SELECIONADO
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Projetos que unem educação, jogos, sistemas e IA.
            </h2>
            <p
              className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${
                isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
              }`}
            >
              Aplicações criadas na prática para resolver desafios reais de aprendizagem,
              produtividade e gestão. Clique para explorar os projetos publicados.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#FF8800] text-white shadow-sm'
                      : isLight
                        ? 'border border-[#2B2927]/12 bg-white/75 text-[#2B2927] hover:border-[#2B2927]/30'
                        : 'border border-white/10 bg-[#181D29] text-[#A1A7B4] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              data-reveal
              className={`group flex flex-col justify-between rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
                isLight
                  ? 'border-[#2B2927]/10 bg-white/85 shadow-sm hover:border-[#FF8800]/50 hover:shadow-xl'
                  : 'border-white/10 bg-[#171C27] hover:border-[#38BDF8]/45'
              }`}
            >
              <div>
                <ProjectVisualPreview project={project} />

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold">{project.name}</h3>
                    <p
                      className={`mt-0.5 text-xs font-medium ${
                        isLight ? 'text-[#6B655E]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {project.subtitle}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      project.status === 'live'
                        ? isLight
                          ? 'bg-emerald-500/15 text-emerald-700'
                          : 'bg-emerald-500/15 text-emerald-400'
                        : isLight
                          ? 'bg-amber-500/15 text-amber-700'
                          : 'bg-amber-500/15 text-amber-400'
                    }`}
                  >
                    {project.status === 'live' ? 'Publicado' : 'Em desenvolvimento'}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                  }`}
                >
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium ${
                        isLight
                          ? 'bg-[#2B2927]/[0.06] text-[#2B2927]'
                          : 'bg-white/[0.06] text-[#CBD5E1]'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`mt-6 flex items-center justify-between border-t pt-4 ${
                  isLight ? 'border-[#2B2927]/10' : 'border-white/10'
                }`}
              >
                {project.url ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] opacity-65">
                      <Globe className="h-3.5 w-3.5" />
                      {project.url.replace('https://', '')}
                    </span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FF8800] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#EA7A00]"
                    >
                      <span>Acessar projeto</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </>
                ) : (
                  <span
                    className={`font-mono text-[11px] ${
                      isLight ? 'text-[#6B655E]' : 'text-[#94A3B8]'
                    }`}
                  >
                    Projeto em fase de desenvolvimento e testes internos
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
