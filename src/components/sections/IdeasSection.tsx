import { useState } from 'react';
import { ArrowRight, BookOpenText, Clock, X } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  ARTICLES_DATA,
  type ArticleCategory,
  type ArticleItem,
} from '@/data/articlesData';

interface SectionProps {
  themeMode: 'light' | 'graphite';
}

export function IdeasSection({ themeMode }: SectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>('Todas');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const isLight = themeMode === 'light';

  const filteredArticles =
    selectedCategory === 'Todas'
      ? ARTICLES_DATA
      : ARTICLES_DATA.filter((article) => article.category === selectedCategory);

  return (
    <section
      id="ideias"
      className={`relative py-20 sm:py-28 ${
        isLight ? 'bg-[#F5E8D8] text-[#2B2927]' : 'bg-[#0F131B] text-[#F4F2ED]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal>
          <div>
            <div className="inline-block -rotate-2 bg-[#FF8800] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              IDEIAS E REFLEXÕES
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Caderno aberto de estudos, ensaios e experiências.
            </h2>
            <p
              className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${
                isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
              }`}
            >
              Artigos e anotações conectando sala de aula, comportamento humano, Matemática e
              Inteligência Artificial.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2" data-reveal>
          {ARTICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#233E73] text-white'
                    : isLight
                      ? 'border border-[#2B2927]/12 bg-[#FAF0E4] text-[#2B2927] hover:border-[#2B2927]/30'
                      : 'border border-white/10 bg-[#171C27] text-[#A1A7B4] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              data-reveal
              className={`flex flex-col justify-between rounded-3xl border p-6 transition-all hover:-translate-y-1 ${
                isLight
                  ? 'border-[#2B2927]/10 bg-[#FAF0E4] hover:border-[#FF8800]/50'
                  : 'border-white/10 bg-[#171C27] hover:border-[#FF8800]/45'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF8800]">
                    {article.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] ${
                      isLight ? 'text-[#6B655E]' : 'text-[#94A3B8]'
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug">
                  {article.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                  }`}
                >
                  {article.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className={`mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors hover:text-[#FF8800] ${
                  isLight ? 'text-[#233E73]' : 'text-[#38BDF8]'
                }`}
              >
                <BookOpenText className="h-3.5 w-3.5" />
                <span>Ler reflexão</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className={`max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8 ${
              isLight ? 'bg-[#FAF0E4] text-[#2B2927]' : 'border border-white/10 bg-[#131823] text-[#F4F2ED]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-current/10 pb-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF8800]">
                  {activeArticle.category} • {activeArticle.readTime}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight">
                  {activeArticle.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Fechar leitura"
                onClick={() => setActiveArticle(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-current/10 hover:bg-current/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`mt-6 space-y-4 text-sm leading-relaxed sm:text-base ${
                isLight ? 'text-[#3F3B37]' : 'text-[#CBD5E1]'
              }`}
            >
              {activeArticle.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-end border-t border-current/10 pt-4">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-full bg-[#FF8800] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#EA7A00]"
              >
                Concluir leitura
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
