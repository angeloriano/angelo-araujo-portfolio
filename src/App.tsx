import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSection } from '@/components/HeroSection';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navbar } from '@/components/Navbar';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { IdeasSection } from '@/components/sections/IdeasSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { PsychoanalysisSection } from '@/components/sections/PsychoanalysisSection';
import { TechnologySection } from '@/components/sections/TechnologySection';
import { type NavItem, type NavSectionId, type SceneFocusId } from '@/data/siteContent';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useStudioAudio } from '@/hooks/useStudioAudio';
import { SceneFallback } from '@/scene/SceneFallback';
import { StudioScene } from '@/scene/StudioScene';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const capabilities = useDeviceCapabilities();
  const studioAudio = useStudioAudio();
  const rootRef = useRef<HTMLDivElement>(null);

  const [activeFocus, setActiveFocus] = useState<SceneFocusId>('overview');
  const [activeSection, setActiveSection] = useState<NavSectionId>('inicio');
  const [wireframe, setWireframe] = useState(false);
  const [prefer3D, setPrefer3D] = useState(true);
  const [themeMode, setThemeMode] = useState<'light' | 'graphite'>('light');
  const [webglFailed, setWebglFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const canUse3D = capabilities.supportsWebGL && !webglFailed;
  const use3D = canUse3D && prefer3D;

  // Smooth scroll to section by ID
  const scrollToSection = (sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'inicio') {
      setActiveFocus('overview');
      window.scrollTo({
        top: 0,
        behavior: capabilities.prefersReducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({
        behavior: capabilities.prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleSelectNav = (item: NavItem) => {
    if (item.focusTarget) {
      setActiveFocus(item.focusTarget);
    }
    scrollToSection(item.id);
  };

  // Track active navigation section on scroll
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'inicio',
      'sobre',
      'educacao',
      'psicanalise',
      'tecnologia',
      'projetos',
      'contato',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSectionId;
            if (sectionIds.includes(id)) {
              setActiveSection(id);
            }
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger reveal animations for editorial sections
  useEffect(() => {
    if (capabilities.prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      blocks.forEach((block) => {
        gsap.from(block, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  return (
    <div
      ref={rootRef}
      className={`relative min-h-[100dvh] w-full transition-colors duration-500 ${
        themeMode === 'light'
          ? 'bg-[#F5EFE6] text-[#1A1918]'
          : 'bg-[#14171F] text-[#F3F1EC]'
      }`}
    >
      <LoadingScreen isReady={use3D ? sceneReady : true} themeMode={themeMode} />

      <Navbar
        activeSection={activeSection}
        onSelectNav={handleSelectNav}
        use3D={use3D}
        canUse3D={canUse3D}
        themeMode={themeMode}
        isMusicPlaying={studioAudio.isPlaying}
        onToggle3D={() => setPrefer3D((prev) => !prev)}
        onToggleTheme={() =>
          setThemeMode((prev) => (prev === 'light' ? 'graphite' : 'light'))
        }
        onToggleAudio={studioAudio.toggleAudio}
      />

      {/* HERO — Interactive 3D Blender Studio */}
      <section id="inicio" className="relative min-h-[100dvh] w-full overflow-hidden">
        {use3D ? (
          <StudioScene
            activeFocus={activeFocus}
            onSelectFocus={setActiveFocus}
            wireframe={wireframe}
            themeMode={themeMode}
            isMusicPlaying={studioAudio.isPlaying}
            onToggleAudio={studioAudio.toggleAudio}
            capabilities={capabilities}
            onReady={() => setSceneReady(true)}
            onErrorFallback={() => {
              setWebglFailed(true);
              setSceneReady(true);
            }}
          />
        ) : (
          <div className="absolute inset-0">
            <SceneFallback
              activeFocus={activeFocus}
              onSelectFocus={setActiveFocus}
              reducedMotion={capabilities.prefersReducedMotion}
            />
          </div>
        )}

        <HeroSection
          activeFocus={activeFocus}
          wireframe={wireframe}
          use3D={use3D}
          themeMode={themeMode}
          isMusicPlaying={studioAudio.isPlaying}
          reducedMotion={capabilities.prefersReducedMotion}
          onSelectFocus={setActiveFocus}
          onNavigateSection={scrollToSection}
          onToggleWireframe={() => setWireframe((prev) => !prev)}
          onToggleAudio={studioAudio.toggleAudio}
        />
      </section>

      {/* EXPANDED EDITORIAL SECTIONS */}
      <main className="overflow-x-hidden">
        <AboutSection themeMode={themeMode} />
        <EducationSection themeMode={themeMode} />
        <PsychoanalysisSection themeMode={themeMode} />
        <TechnologySection themeMode={themeMode} />
        <ProjectsSection themeMode={themeMode} />
        <IdeasSection themeMode={themeMode} />
      </main>

      <ContactSection
        themeMode={themeMode}
        onScrollTop={() => scrollToSection('inicio')}
      />
    </div>
  );
}

export default App;
