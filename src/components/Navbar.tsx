import { useEffect, useState } from 'react';
import { Box, Layers, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, SITE_IDENTITY, type NavItem, type NavSectionId } from '@/data/siteContent';

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectNav: (item: NavItem) => void;
  use3D: boolean;
  canUse3D: boolean;
  themeMode: 'light' | 'graphite';
  onToggle3D: () => void;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  onSelectNav,
  use3D,
  canUse3D,
  themeMode,
  onToggle3D,
  onToggleTheme,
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

        {/* Center Warm-Beige Floating Pill Navigation (99% Reference HeaderHome.vue style) */}
        <nav
          aria-label="Navegação principal"
          className={`hidden items-center gap-1 rounded-full p-[3px] shadow-sm transition-colors xl:flex ${
            isLight
              ? 'bg-[#E9DED0] text-[#2B2927]'
              : 'border border-white/10 bg-[#171C27]/90 text-[#F4F2ED] backdrop-blur-md'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`rounded-full px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] transition-all ${
                  isActive
                    ? 'bg-[#FF8800] text-white shadow-sm'
                    : isLight
                      ? 'text-[#2B2927] hover:bg-black/[0.04]'
                      : 'text-[#CBD5E1] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Top-Right Bright Orange Pill CTA + Circular Controls (exact reference pairing) */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleNavClick(NAV_ITEMS[6])}
            className="hidden rounded-full bg-[#FF8800] px-5 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-white shadow-sm transition-all hover:bg-[#EA7A00] active:scale-[0.98] sm:inline-flex"
          >
            Vamos conversar
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isLight ? 'Alternar para Estúdio Grafite' : 'Alternar para Estúdio Claro'}
            aria-label={isLight ? 'Alternar para Estúdio Grafite' : 'Alternar para Estúdio Claro'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors ${
              isLight
                ? 'bg-[#E9DED0] text-[#2B2927] hover:bg-[#DFD0BE]'
                : 'border border-white/15 bg-[#181D29] text-[#F4F2ED] hover:border-white/30'
            }`}
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-accent" />}
          </button>

          {canUse3D && (
            <button
              type="button"
              onClick={onToggle3D}
              title={use3D ? 'Alternar para Modo Leve 2.5D' : 'Ativar Cena 3D'}
              aria-label={use3D ? 'Alternar para Modo Leve 2.5D' : 'Ativar Cena 3D'}
              className={`hidden h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors sm:inline-flex ${
                isLight
                  ? 'bg-[#E9DED0] text-[#2B2927] hover:bg-[#DFD0BE]'
                  : 'border border-white/15 bg-[#181D29] text-[#F4F2ED] hover:border-white/30'
              }`}
            >
              {use3D ? <Box className="h-4 w-4 text-[#FF8800]" /> : <Layers className="h-4 w-4" />}
            </button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors xl:hidden ${
              isLight
                ? 'bg-[#E9DED0] text-[#2B2927] hover:bg-[#DFD0BE]'
                : 'border border-white/15 bg-[#181D29] text-[#F4F2ED]'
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
              ? 'studio-glass-light text-[#2B2927]'
              : 'studio-glass text-[#F4F2ED]'
          }`}
        >
          <nav aria-label="Menu móvel" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#FF8800] text-white'
                      : isLight
                        ? 'bg-[#2B2927]/[0.05] text-[#2B2927] hover:bg-[#2B2927]/10'
                        : 'bg-white/[0.05] text-[#A1A7B4] hover:text-white'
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
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium ${
                isLight ? 'bg-[#2B2927]/[0.06] text-[#2B2927]' : 'bg-white/[0.05] text-[#A1A7B4]'
              }`}
            >
              {use3D ? (
                <>
                  <Layers className="h-3.5 w-3.5" />
                  <span>Alternar para Modo Leve</span>
                </>
              ) : (
                <>
                  <Box className="h-3.5 w-3.5 text-[#FF8800]" />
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
