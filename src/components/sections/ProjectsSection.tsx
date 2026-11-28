import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  FolderKanban,
  Languages,
  Layers3,
  Plane,
  Printer,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  ProjectCategory,
  ProjectItem,
} from '@/data/projectsData';

interface ProjectsSectionProps {
  themeMode: 'light' | 'graphite';
}

const ACCENT_BANNER: Record<ProjectItem['accent'], string> = {
  amber: 'bg-[#8C3B0C]',
  navy: 'bg-[#1D3557]',
  tech: 'bg-[#263547]',
  emerald: 'bg-[#1E4638]',
};

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const bannerBg = ACCENT_BANNER[project.accent];

  const renderMotif = () => {
    switch (project.visualMotif) {
      case 'flight':
        return <Plane className="h-10 w-10 text-[#FDBA74]" />;
      case 'magic':
        return <Sparkles className="h-10 w-10 text-[#FDE68A]" />;
      case 'language':
        return <Languages className="h-10 w-10 text-[#BFDBFE]" />;
      case 'guardian':
        return <ShieldCheck className="h-10 w-10 text-[#A7F3D0]" />;
      case 'workspace':
        return <Layers3 className="h-10 w-10 text-[#BFDBFE]" />;
      case 'print':
        return <Printer className="h-10 w-10 text-[#FDBA74]" />;
      case 'shield':
      default:
        return <ShieldAlert className="h-10 w-10 text-[#FDBA74]" />;
    }
  };

  return (
    <div className={`relative flex h-40 items-center justify-between overflow-hidden px-7 ${bannerBg}`}>
      <div className="z-10 max-w-[72%]">
        <span className="inline-block rounded-md bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white">
          {project.category}
        </span>
        <p className="mt-2.5 font-display text-lg font-bold leading-snug text-white">
          {project.subtitle}
        </p>
      </div>

      <div className="z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 border border-white/15">
        {renderMotif()}
      </div>
    </div>
  );
}

export function ProjectsSection({ themeMode }: ProjectsSectionProps) {
  const isLight = themeMode === 'light';
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'Todos') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projetos"
      aria-labelledby="projects-heading"
      className={`relative border-t px-6 py-24 transition-colors duration-500 sm:px-10 lg:px-16 lg:py-28 ${
        isLight
          ? 'border-[#E5DDD0] bg-[#FAF7F2] text-[#1A1918]'
          : 'border-white/10 bg-[#1C212C] text-[#F3F1EC]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal>
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-wide ${
                isLight ? 'bg-[#C95B00] text-white' : 'bg-[#F59E0B] text-[#14171F]'
              }`}
            >
              <FolderKanban className="h-4 w-4" />
              Portfólio de Projetos
            </span>

            <h2
              id="projects-heading"
              className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Experiências digitais, jogos educacionais e aplicações com IA.
            </h2>

            <p
              className={`mt-4 max-w-[65ch] text-base leading-[1.75] sm:text-[17px] ${
                isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
              }`}
            >
              Projetos desenvolvidos na interseção entre ensino de Matemática, aprendizagem
              ativa, produtividade e tecnologia aplicada.
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filtrar projetos por categoria"
          data-reveal
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-[#C95B00] text-white shadow-sm'
                    : isLight
                      ? 'border border-[#D8CEBE] bg-[#FFFFFF] text-[#1A1918] hover:bg-[#EFE8DC]'
                      : 'border border-white/15 bg-[#14171F] text-[#E2E8F0] hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {visibleProjects.map((project) => {
            const isLive = project.status === 'live' && Boolean(project.url);
            return (
              <article
                key={project.id}
                className={`flex flex-col overflow-hidden rounded-3xl border transition-shadow duration-300 ${
                  isLight
                    ? 'border-[#DDD4C5] bg-[#FFFFFF] hover:shadow-lg'
                    : 'border-white/15 bg-[#14171F] hover:border-white/30'
                }`}
              >
                <ProjectVisualPreview project={project} />

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        isLive
                          ? isLight
                            ? 'bg-[#DCFCE7] text-[#14532D]'
                            : 'bg-emerald-500/20 text-emerald-200'
                          : isLight
                            ? 'bg-[#FFEDD5] text-[#7C2D12]'
                            : 'bg-amber-500/20 text-amber-200'
                      }`}
                    >
                      {isLive ? (
                        <>
                          <span className="h-2 w-2 rounded-full bg-current" />
                          Publicado
                        </>
                      ) : (
                        <>
                          <Clock className="h-3.5 w-3.5" />
                          Em desenvolvimento
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug">
                    {project.name}
                  </h3>

                  <p
                    className={`mt-3 flex-1 text-[15px] leading-[1.7] sm:text-base ${
                      isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                    }`}
                  >
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-lg px-3 py-1 text-[13px] font-medium ${
                          isLight
                            ? 'bg-[#FAF7F2] text-[#1A1918] border border-[#E5DDD0]'
                            : 'bg-[#1C212C] text-[#E2E8F0] border border-white/10'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Footer */}
                  <div
                    className={`mt-6 border-t pt-5 ${
                      isLight ? 'border-[#E5DDD0]' : 'border-white/10'
                    }`}
                  >
                    {isLive && project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C95B00] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B04F00]"
                      >
                        <span>Acessar projeto</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <div
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold ${
                          isLight
                            ? 'border-[#D8CEBE] bg-[#FAF7F2] text-[#3D3A36]'
                            : 'border-white/15 bg-[#1C212C] text-[#E2E8F0]'
                        }`}
                      >
                        <Clock className="h-4 w-4" />
                        <span>Projeto em construção</span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
