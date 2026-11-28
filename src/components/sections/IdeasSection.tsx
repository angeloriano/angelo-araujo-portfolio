import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpenText, Clock, X } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  ARTICLES_DATA,
  ArticleCategory,
  ArticleItem,
} from '@/data/articlesData';

interface IdeasSectionProps {
  themeMode: 'light' | 'graphite';
}

export function IdeasSection({ themeMode }: IdeasSectionProps) {
  const isLight = themeMode === 'light';
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>('Todas');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const visibleArticles = useMemo(() => {
    if (selectedCategory === 'Todas') return ARTICLES_DATA;
    return ARTICLES_DATA.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  return (
    <section
      id="ideias"
      aria-labelledby="ideas-heading"
      className={`relative border-t px-6 py-24 transition-colors duration-500 sm:px-10 lg:px-16 lg:py-28 ${
        isLight
          ? 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1A1918]'
          : 'border-white/10 bg-[#14171F] text-[#F3F1EC]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="max-w-3xl" data-reveal>
          <span
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-wide ${
              isLight ? 'bg-[#1D3557] text-white' : 'bg-[#F59E0B] text-[#14171F]'
            }`}
          >
            <BookOpenText className="h-4 w-4" />
            Ideias & Reflexões
          </span>

          <h2
            id="ideas-heading"
            className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
          >
            Notas sobre ensino, mente humana e tecnologia.
          </h2>

          <p
            className={`mt-4 max-w-[65ch] text-base leading-[1.75] sm:text-[17px] ${
              isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
            }`}
          >
            Ensaios breves e reflexões em construção sobre aprendizagem, comportamento, Matemática
            e Inteligência Artificial.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filtrar reflexões por tema"
          data-reveal
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-[#1D3557] text-white shadow-sm'
                    : isLight
                      ? 'border border-[#D8CEBE] bg-[#FAF7F2] text-[#1A1918] hover:bg-[#EFE8DC]'
                      : 'border border-white/15 bg-[#1C212C] text-[#E2E8F0] hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              className={`flex flex-col rounded-3xl border p-7 transition-shadow duration-300 ${
                isLight
                  ? 'border-[#DDD4C5] bg-[#FAF7F2] hover:shadow-md'
                  : 'border-white/15 bg-[#1C212C] hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`rounded-lg px-3 py-1 text-[13px] font-bold ${
                    isLight
                      ? 'bg-[#1D3557]/10 text-[#1D3557]'
                      : 'bg-[#F59E0B]/15 text-[#FDBA74]'
                  }`}
                >
                  {article.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                    isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold leading-snug">
                {article.title}
              </h3>

              <p
                className={`mt-3 flex-1 text-[15px] leading-[1.7] sm:text-base ${
                  isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                }`}
              >
                {article.summary}
              </p>

              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className={`mt-6 inline-flex items-center gap-2 self-start rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                  isLight
                    ? 'bg-[#FFFFFF] text-[#C95B00] border border-[#DDD4C5] hover:bg-[#C95B00] hover:text-white'
                    : 'bg-[#14171F] text-[#FDBA74] border border-white/15 hover:bg-[#F59E0B] hover:text-[#14171F]'
                }`}
              >
                <span>Ler reflexão</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* High-Legibility Reading Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-article-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-7 shadow-2xl sm:p-10 ${
              isLight
                ? 'border-[#DDD4C5] bg-[#FAF7F2] text-[#1A1918]'
                : 'border-white/20 bg-[#1C212C] text-[#F3F1EC]'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-lg px-3.5 py-1 text-sm font-bold ${
                    isLight ? 'bg-[#1D3557] text-white' : 'bg-[#F59E0B] text-[#14171F]'
                  }`}
                >
                  {activeArticle.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                    isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  {activeArticle.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Fechar leitura"
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isLight
                    ? 'border-[#D8CEBE] bg-[#FFFFFF] text-[#1A1918] hover:bg-[#EFE8DC]'
                    : 'border-white/20 bg-[#14171F] text-white hover:bg-white/10'
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id="modal-article-title"
              className="mt-6 font-display text-2xl font-extrabold leading-[1.2] sm:text-3xl"
            >
              {activeArticle.title}
            </h3>

            <div
              className={`mt-6 max-w-[65ch] space-y-5 text-[17px] leading-[1.8] sm:text-[18px] ${
                isLight ? 'text-[#2B2927]' : 'text-[#E2E8F0]'
              }`}
            >
              {activeArticle.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div
              className={`mt-8 flex justify-end border-t pt-6 ${
                isLight ? 'border-[#E5DDD0]' : 'border-white/15'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-xl bg-[#C95B00] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B04F00]"
              >
                Concluir leitura
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
