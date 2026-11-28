import { useEffect, useState } from 'react';
import { Box, Layers, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { NAV_ITEMS, SITE_IDENTITY, type NavItem, type NavSectionId } from '@/data/siteContent';

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectNav: (item: NavItem) => void;
  use3D: boolean;
  canUse3D: boolean;
  themeMode: 'light' | 'graphite';
  isMusicPlaying: boolean;
  onToggle3D: () => void;
  onToggleTheme: () => void;
  onToggleAudio: () => void;
}

export function Navbar({
  activeSection,
  onSelectNav,
  use3D,
  canUse3D,
  themeMode,
  isMusicPlaying,
  onToggle3D,
  onToggleTheme,
  onToggleAudio,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isLight = themeMode === 'light';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (item: NavItem) => {
    onSelectNav(item);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 transition-all duration-300">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* Top-Left Brand Mark (cleanly hidden on initial Hero, fades in on scroll matching reference) */}
        <button
          type="button"
          onClick={() => handleNavClick(NAV_ITEMS[0])}
          aria-label="Voltar ao início"
          className={`group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 transition-all duration-300 ${
            scrolled
              ? isLight
                ? 'pointer-events-auto opacity-100 studio-glass-light shadow-sm'
                : 'pointer-events-auto opacity-100 studio-glass shadow-sm'
              : 'pointer-events-none opacity-0'
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#233E73] font-display text-xs font-black tracking-tight text-white shadow-sm transition-transform group-hover:scale-105">
            {SITE_IDENTITY.monogram}
          </span>
          <span
            className={`hidden font-display text-xs font-bold uppercase tracking-[0.18em] sm:inline ${
              isLight ? 'text-[#2B2927]' : 'text-[#F4F2ED]'
            }`}
          >
            {SITE_IDENTITY.name}
          </span>
        </button>

        {/* Center Warm-Beige Floating Pill Navigation */}
        <nav
          aria-label="Navegação principal"
          className={`hidden items-center gap-1 rounded-full p-[4px] shadow-sm transition-colors xl:flex ${
            isLight
              ? 'border border-[#1A1918]/10 bg-[#FAF7F2]/95 text-[#1A1918] backdrop-blur-md'
              : 'border border-white/15 bg-[#1B202C]/95 text-[#F3F1EC] backdrop-blur-md'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`rounded-full px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.08em] transition-all ${
                  isActive
                    ? 'bg-[#C95B00] text-white shadow-sm'
                    : isLight
                      ? 'text-[#1A1918] hover:bg-black/[0.06]'
                      : 'text-[#E5E7EB] hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Top-Right Pill CTA + Circular Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleNavClick(NAV_ITEMS[6])}
            className="hidden rounded-full bg-[#C95B00] px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-sm transition-all hover:bg-[#B04F00] active:scale-[0.98] sm:inline-flex"
          >
            Vamos conversar
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            title={isMusicPlaying ? 'Pausar música do estúdio (M)' : 'Tocar música do estúdio (M)'}
            aria-label={isMusicPlaying ? 'Pausar música do estúdio' : 'Tocar música do estúdio'}
            aria-pressed={isMusicPlaying}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors ${
              isMusicPlaying
                ? 'bg-[#C95B00] text-white hover:bg-[#B04F00]'
                : isLight
                  ? 'bg-[#FAF7F2] text-[#1A1918] border border-[#1A1918]/15 hover:bg-[#EFE8DC]'
                  : 'border border-white/20 bg-[#1B202C] text-[#F3F1EC] hover:border-white/40'
            }`}
          >
            {isMusicPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isLight ? 'Alternar para Estúdio Grafite' : 'Alternar para Estúdio Claro'}
            aria-label={isLight ? 'Alternar para Estúdio Grafite' : 'Alternar para Estúdio Claro'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors ${
              isLight
                ? 'bg-[#FAF7F2] text-[#1A1918] border border-[#1A1918]/15 hover:bg-[#EFE8DC]'
                : 'border border-white/20 bg-[#1B202C] text-[#F3F1EC] hover:border-white/40'
            }`}
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#FDBA74]" />}
          </button>

          {canUse3D && (
            <button
              type="button"
              onClick={onToggle3D}
              title={use3D ? 'Alternar para Modo Leve 2.5D' : 'Ativar Cena 3D'}
              aria-label={use3D ? 'Alternar para Modo Leve 2.5D' : 'Ativar Cena 3D'}
              className={`hidden h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors sm:inline-flex ${
                isLight
                  ? 'bg-[#FAF7F2] text-[#1A1918] border border-[#1A1918]/15 hover:bg-[#EFE8DC]'
                  : 'border border-white/20 bg-[#1B202C] text-[#F3F1EC] hover:border-white/40'
              }`}
            >
              {use3D ? <Box className="h-4 w-4 text-[#C95B00]" /> : <Layers className="h-4 w-4" />}
            </button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors xl:hidden ${
              isLight
                ? 'bg-[#FAF7F2] text-[#1A1918] border border-[#1A1918]/15 hover:bg-[#EFE8DC]'
                : 'border border-white/20 bg-[#1B202C] text-[#F3F1EC]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`mx-5 mt-1 rounded-2xl p-4 shadow-xl xl:hidden ${
            isLight
              ? 'studio-glass-light text-[#1A1918]'
              : 'studio-glass text-[#F3F1EC]'
          }`}
        >
          <nav aria-label="Menu móvel" className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-bold tracking-wide transition-colors ${
                    isActive
                      ? 'bg-[#C95B00] text-white'
                      : isLight
                        ? 'bg-[#1A1918]/[0.06] text-[#1A1918] hover:bg-[#1A1918]/[0.12]'
                        : 'bg-white/[0.08] text-[#E5E7EB] hover:bg-white/[0.14] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {canUse3D && (
            <button
              type="button"
              onClick={() => {
                onToggle3D();
                setMobileOpen(false);
              }}
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
                isLight
                  ? 'bg-[#1A1918]/[0.08] text-[#1A1918]'
                  : 'bg-white/[0.08] text-[#E5E7EB]'
              }`}
            >
              {use3D ? (
                <>
                  <Layers className="h-4 w-4" />
                  <span>Alternar para Modo Leve</span>
                </>
              ) : (
                <>
                  <Box className="h-4 w-4 text-[#C95B00]" />
                  <span>Ativar Cena 3D Interativa</span>
                </>
              )}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
