import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Settings2,
  X,
} from 'lucide-react';
import { CONTACT_CHANNELS, ContactChannel, SITE_IDENTITY } from '@/data/siteContent';

interface ContactSectionProps {
  themeMode: 'light' | 'graphite';
  onScrollTop: () => void;
}

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'whatsapp':
      return <MessageCircle className="h-6 w-6" />;
    case 'email':
      return <Mail className="h-6 w-6" />;
    case 'instagram':
      return <Instagram className="h-6 w-6" />;
    case 'github':
      return <Github className="h-6 w-6" />;
    case 'linkedin':
      return <Linkedin className="h-6 w-6" />;
  }
}

export function ContactSection({ themeMode, onScrollTop }: ContactSectionProps) {
  const isLight = themeMode === 'light';
  const [unconfiguredChannel, setUnconfiguredChannel] = useState<ContactChannel | null>(null);

  return (
    <footer
      id="contato"
      aria-labelledby="contact-heading"
      className={`relative border-t px-6 pb-14 pt-24 transition-colors duration-500 sm:px-10 lg:px-16 lg:pt-28 ${
        isLight
          ? 'border-[#E5DDD0] bg-[#F3EEE5] text-[#1A1918]'
          : 'border-white/10 bg-[#1C212C] text-[#F3F1EC]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Final Call to Action */}
        <div className="max-w-3xl" data-reveal>
          <span
            className={`inline-flex items-center rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-wide ${
              isLight ? 'bg-[#C95B00] text-white' : 'bg-[#F59E0B] text-[#14171F]'
            }`}
          >
            Contato
          </span>

          <h2
            id="contact-heading"
            className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
          >
            Vamos transformar ideias em projetos?
          </h2>

          <p
            className={`mt-4 max-w-[65ch] text-base leading-[1.75] sm:text-[17px] ${
              isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
            }`}
          >
            Estou aberto a conversas sobre educação, jogos educacionais, aplicativos com
            Inteligência Artificial, palestras e parcerias criativas.
          </p>
        </div>

        {/* Contact Channel Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
          {CONTACT_CHANNELS.map((channel) => {
            const cardClasses = `group flex flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-300 ${
              isLight
                ? 'border-[#DDD4C5] bg-[#FFFFFF] hover:border-[#C95B00] hover:shadow-md'
                : 'border-white/15 bg-[#14171F] hover:border-[#F59E0B]'
            }`;

            const inner = (
              <>
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isLight
                          ? 'bg-[#FAF7F2] text-[#C95B00]'
                          : 'bg-[#1C212C] text-[#FDBA74]'
                      }`}
                    >
                      <ChannelIcon id={channel.id} />
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                      }`}
                    />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold">{channel.label}</h3>
                  <p
                    className={`mt-2 break-words text-[15px] leading-relaxed ${
                      isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
                    }`}
                  >
                    {channel.subtitle}
                  </p>
                </div>

                <span
                  className={`mt-5 inline-flex items-center gap-1.5 text-sm font-bold ${
                    channel.href
                      ? isLight
                        ? 'text-[#C95B00]'
                        : 'text-[#FDBA74]'
                      : isLight
                        ? 'text-[#1D3557]'
                        : 'text-[#93C5FD]'
                  }`}
                >
                  {channel.href ? 'Abrir canal' : 'Configurar link'}
                </span>
              </>
            );

            if (channel.href) {
              const isExternal = channel.href.startsWith('http');
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={cardClasses}
                >
                  {inner}
                </a>
              );
            }

            return (
              <button
                key={channel.id}
                type="button"
                onClick={() => setUnconfiguredChannel(channel)}
                className={cardClasses}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* Bottom Editorial Footer */}
        <div
          className={`mt-16 flex flex-col items-start justify-between gap-6 border-t pt-8 sm:flex-row sm:items-center ${
            isLight ? 'border-[#D8CEBE]' : 'border-white/15'
          }`}
        >
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight">
              {SITE_IDENTITY.name}
            </p>
            <p
              className={`mt-1 text-sm leading-relaxed ${
                isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
              }`}
            >
              {SITE_IDENTITY.positioning}
            </p>
            <p
              className={`mt-2 text-xs font-medium ${
                isLight ? 'text-[#4B4742]' : 'text-[#CBD5E1]'
              }`}
            >
              Cena 3D de referência adaptada de{' '}
              <a
                href="https://david-hckh.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#C95B00]"
              >
                David Heckhoff (MIT)
              </a>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition-colors ${
              isLight
                ? 'border-[#C7B9A5] bg-[#FFFFFF] text-[#1A1918] hover:bg-[#1D3557] hover:text-white'
                : 'border-white/20 bg-[#14171F] text-[#F3F1EC] hover:bg-[#F59E0B] hover:text-[#14171F]'
            }`}
          >
            <ArrowUp className="h-4 w-4" />
            <span>Voltar ao topo</span>
          </button>
        </div>
      </div>

      {/* Configurable Channel Notice Modal */}
      {unconfiguredChannel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="channel-modal-title"
          onClick={() => setUnconfiguredChannel(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`w-full max-w-md rounded-3xl border p-7 shadow-2xl ${
              isLight
                ? 'border-[#DDD4C5] bg-[#FAF7F2] text-[#1A1918]'
                : 'border-white/20 bg-[#1C212C] text-[#F3F1EC]'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                    isLight
                      ? 'bg-[#1D3557]/10 text-[#1D3557]'
                      : 'bg-[#F59E0B]/15 text-[#FDBA74]'
                  }`}
                >
                  <Settings2 className="h-5 w-5" />
                </div>
                <h3 id="channel-modal-title" className="font-display text-xl font-bold">
                  {unconfiguredChannel.label} configurável
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setUnconfiguredChannel(null)}
                aria-label="Fechar aviso"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
                  isLight
                    ? 'border-[#D8CEBE] bg-[#FFFFFF] text-[#1A1918]'
                    : 'border-white/20 bg-[#14171F] text-white'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p
              className={`mt-4 text-base leading-relaxed ${
                isLight ? 'text-[#3D3A36]' : 'text-[#E2E8F0]'
              }`}
            >
              Este espaço está pronto para receber seu link real sem dados fictícios. Quando quiser
              ativá-lo, basta informar o endereço no arquivo de configuração:
            </p>

            <p
              className={`mt-4 rounded-xl border p-3.5 font-mono text-sm ${
                isLight
                  ? 'border-[#DDD4C5] bg-[#FFFFFF] text-[#1D3557]'
                  : 'border-white/15 bg-[#14171F] text-[#FDBA74]'
              }`}
            >
              {unconfiguredChannel.placeholderNote}
            </p>

            <button
              type="button"
              onClick={() => setUnconfiguredChannel(null)}
              className="mt-6 w-full rounded-xl bg-[#C95B00] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B04F00]"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
