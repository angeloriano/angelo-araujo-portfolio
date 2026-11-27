import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { CONTACT_CHANNELS, SITE_IDENTITY, type ContactChannel } from '@/data/siteContent';

interface SectionProps {
  themeMode: 'light' | 'graphite';
  onScrollTop: () => void;
}

const CHANNEL_ICONS = {
  whatsapp: MessageCircle,
  email: Mail,
  instagram: Instagram,
  linkedin: Linkedin,
} as const;

export function ContactSection({ themeMode, onScrollTop }: SectionProps) {
  const [selectedUnconfigured, setSelectedUnconfigured] = useState<ContactChannel | null>(null);
  const [copiedNote, setCopiedNote] = useState(false);
  const isLight = themeMode === 'light';

  const handleCopyBrief = async () => {
    const template =
      'Olá, Ângelo! Vi seu portfólio e gostaria de conversar sobre um projeto envolvendo educação, comportamento humano ou Inteligência Artificial.';
    try {
      await navigator.clipboard.writeText(template);
      setCopiedNote(true);
      setTimeout(() => setCopiedNote(false), 2500);
    } catch {
      setCopiedNote(false);
    }
  };

  return (
    <footer
      id="contato"
      className={`relative py-20 sm:py-28 ${
        isLight ? 'bg-[#EBE0D2] text-[#2B2927]' : 'border-t border-white/10 bg-[#0B0D12] text-[#F4F2ED]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <div className="inline-block -rotate-2 bg-[#233E73] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
            CONTATO
          </div>

          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Vamos transformar ideias em projetos?
          </h2>

          <p
            className={`mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${
              isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
            }`}
          >
            Aberto a diálogos sobre educação, jogos educacionais, comportamento humano, sistemas
            digitais e projetos com Inteligência Artificial.
          </p>
        </div>

        {/* 4 Configurable Channels */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {CONTACT_CHANNELS.map((channel) => {
            const Icon = CHANNEL_ICONS[channel.id];

            if (channel.href) {
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex flex-col justify-between rounded-3xl border p-6 transition-all hover:-translate-y-1 ${
                    isLight
                      ? 'border-[#2B2927]/10 bg-[#FAF0E4] hover:border-[#FF8800]'
                      : 'border-white/10 bg-[#161B25] hover:border-[#FF8800]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF8800]/15 text-[#FF8800]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF8800] group-hover:opacity-100" />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-lg font-bold">{channel.label}</h3>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                      }`}
                    >
                      {channel.subtitle}
                    </p>
                  </div>
                </a>
              );
            }

            return (
              <button
                key={channel.id}
                type="button"
                onClick={() => setSelectedUnconfigured(channel)}
                className={`group flex flex-col justify-between rounded-3xl border p-6 text-left transition-all hover:-translate-y-1 ${
                  isLight
                    ? 'border-[#2B2927]/10 bg-[#FAF0E4] hover:border-[#FF8800]'
                    : 'border-white/10 bg-[#161B25] hover:border-[#FF8800]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF8800]/15 text-[#FF8800]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#FF8800]/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FF8800]">
                    Configurável
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="font-display text-lg font-bold">{channel.label}</h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isLight ? 'text-[#5E5851]' : 'text-[#A1A7B4]'
                    }`}
                  >
                    {channel.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Centered Scroll-to-Top & Copyright Footer (David Heckhoff rhythm) */}
        <div className="mt-16 flex flex-col items-center gap-6 border-t border-current/10 pt-10 text-center">
          <button
            type="button"
            onClick={onScrollTop}
            aria-label="Voltar ao topo"
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-transform hover:-translate-y-0.5 ${
              isLight
                ? 'bg-[#FAF0E4] text-[#2B2927] hover:bg-white'
                : 'border border-white/15 bg-[#161B25] text-white hover:border-[#FF8800]'
            }`}
          >
            <ArrowUp className="h-5 w-5" />
          </button>

          <div>
            <p className="font-display text-sm font-bold">{SITE_IDENTITY.name}</p>
            <p
              className={`mt-1 text-xs ${
                isLight ? 'text-[#5E5851]' : 'text-[#94A3B8]'
              }`}
            >
              {SITE_IDENTITY.triad} — {SITE_IDENTITY.positioning}
            </p>
            <p
              className={`mt-3 text-[11px] ${
                isLight ? 'text-[#6B655E]' : 'text-[#64748B]'
              }`}
            >
              Base 3D e estética inspiradas no portfólio open-source de{' '}
              <a
                href="https://david-hckh.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#FF8800]"
              >
                David Heckhoff
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      {/* Modal when channel href is not yet configured */}
      {selectedUnconfigured && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedUnconfigured(null)}
        >
          <div
            className={`w-full max-w-md rounded-3xl p-6 shadow-2xl ${
              isLight ? 'bg-[#FAF0E4] text-[#2B2927]' : 'border border-white/10 bg-[#131823] text-[#F4F2ED]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-current/10 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF8800]">
                Canal {selectedUnconfigured.label}
              </span>
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => setSelectedUnconfigured(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-current/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed opacity-85">
              Este espaço está pronto para receber seu link real de{' '}
              <strong>{selectedUnconfigured.label}</strong> sem inventar dados de contato.
            </p>
            <p className="mt-2 rounded-xl bg-current/[0.06] p-3 font-mono text-xs">
              {selectedUnconfigured.placeholderNote}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-2 rounded-full border border-current/20 px-4 py-2 text-xs font-semibold hover:bg-current/5"
              >
                {copiedNote ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Mensagem modelo copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar mensagem de contato</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedUnconfigured(null)}
                className="rounded-full bg-[#FF8800] px-4 py-2 text-xs font-bold text-white"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
