export type SceneFocusId = 'overview' | 'education' | 'psychoanalysis' | 'technology';

export type NavSectionId =
  | 'inicio'
  | 'sobre'
  | 'educacao'
  | 'psicanalise'
  | 'tecnologia'
  | 'projetos'
  | 'contato';

export interface NavItem {
  id: NavSectionId;
  label: string;
  focusTarget?: SceneFocusId;
}

export interface CameraPreset {
  id: SceneFocusId;
  label: string;
  shortLabel: string;
  accent: 'amber' | 'tech' | 'warm';
  position: [number, number, number];
  target: [number, number, number];
  mobilePosition: [number, number, number];
  mobileTarget: [number, number, number];
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface ContactChannel {
  id: 'whatsapp' | 'email' | 'instagram' | 'linkedin' | 'github';
  label: string;
  subtitle: string;
  href: string | null;
  placeholderNote: string;
}

export const SITE_IDENTITY = {
  firstName: 'Ângelo',
  lastName: 'Araújo',
  name: 'Ângelo Araújo',
  displayName: 'ÂNGELO ARAÚJO',
  monogram: 'ÂA',
  badge: 'EDUCAÇÃO • PSICANÁLISE • IA',
  triad: 'Educação. Comportamento. Tecnologia.',
  positioning:
    'Conectando conhecimento, pessoas e inovação para transformar possibilidades em realidade.',
  heroQuote:
    'Mais de duas décadas ensinando, uma trajetória dedicada a compreender pessoas e uma curiosidade permanente por aquilo que ainda podemos construir.',
  ctaPrimary: 'Conheça minha trajetória',
  ctaSecondary: 'Explore meus projetos',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Início', focusTarget: 'overview' },
  { id: 'sobre', label: 'Sobre', focusTarget: 'overview' },
  { id: 'educacao', label: 'Educação', focusTarget: 'education' },
  { id: 'psicanalise', label: 'Psicanálise', focusTarget: 'psychoanalysis' },
  { id: 'tecnologia', label: 'Tecnologia', focusTarget: 'technology' },
  { id: 'projetos', label: 'Projetos', focusTarget: 'technology' },
  { id: 'contato', label: 'Contato', focusTarget: 'overview' },
];

// Exact waypoints-data.ts camera coordinates matching the reference room.glb scale
export const CAMERA_PRESETS: Record<SceneFocusId, CameraPreset> = {
  overview: {
    id: 'overview',
    label: 'Estúdio Completo',
    shortLabel: 'Início',
    accent: 'amber',
    position: [0, 6, 10],
    target: [0, 3, 0],
    mobilePosition: [0, 8.8, 17.8],
    mobileTarget: [0, 5.8, 0],
    title: 'Estúdio Criativo',
    subtitle: 'Educação • Psicanálise • Inteligência Artificial',
    description:
      'Um espaço onde o rigor da Matemática, a escuta do comportamento humano e a criação com Inteligência Artificial convivem na mesma mesa.',
    highlights: [
      '+20 anos como professor de Matemática',
      'Formação e atuação ligada à Psicanálise',
      'Aplicativos, sistemas e jogos com IA',
    ],
  },
  education: {
    id: 'education',
    label: 'Educação & Matemática',
    shortLabel: 'Educação',
    accent: 'amber',
    position: [0.5, 5.4, 7.2],
    target: [1.1, 3.1, -0.2],
    mobilePosition: [-0.6, 6.4, 9.8],
    mobileTarget: [0.0, 3.3, -0.2],
    title: 'Educação e Matemática',
    subtitle: 'Mais de 20 anos em sala de aula',
    description:
      'Ensino e aprendizagem como processos vivos: atividades pedagógicas, jogos educacionais e metodologias que despertam raciocínio e autonomia.',
    highlights: [
      'Desenvolvimento de atividades pedagógicas',
      'Criação de jogos educacionais',
      'Tecnologia aplicada à educação',
    ],
  },
  psychoanalysis: {
    id: 'psychoanalysis',
    label: 'Psicanálise & Comportamento',
    shortLabel: 'Psicanálise',
    accent: 'warm',
    position: [2.2, 5.8, 7.4],
    target: [2.1, 3.9, -0.5],
    mobilePosition: [0.4, 6.6, 9.8],
    mobileTarget: [0.4, 3.8, -0.5],
    title: 'Psicanálise e Comportamento',
    subtitle: 'Compreender pessoas para ensinar e criar melhor',
    description:
      'A escuta e o estudo do comportamento humano revelam como emoções, vínculos e autoconhecimento moldam a forma como aprendemos e inovamos.',
    highlights: [
      'Emoções e aprendizagem',
      'Relações interpessoais e desenvolvimento humano',
      'Autoconhecimento aplicado à vida e ao ensino',
    ],
  },
  technology: {
    id: 'technology',
    label: 'Tecnologia & IA',
    shortLabel: 'Tecnologia',
    accent: 'tech',
    position: [1.6, 5.2, 7.2],
    target: [2.1, 3.1, -0.2],
    mobilePosition: [0.2, 6.2, 9.6],
    mobileTarget: [0.3, 3.2, -0.2],
    title: 'Tecnologia e Inteligência Artificial',
    subtitle: 'Apps, sistemas, jogos e automação',
    description:
      'Pesquisa aplicada em Inteligência Artificial e criação de soluções digitais — de aplicativos e plataformas a jogos interativos e sistemas inteligentes.',
    highlights: [
      'Apps educacionais & assistentes com IA',
      'Jogos interativos, sites e sistemas',
      'Automação, no-code e low-code',
    ],
  },
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    subtitle: 'Conversa direta sobre projetos e parcerias',
    href: null,
    placeholderNote: 'Configure sua URL wa.me em src/data/siteContent.ts',
  },
  {
    id: 'email',
    label: 'E-mail',
    subtitle: 'angelolandrade@proton.me',
    href: 'mailto:angelolandrade@proton.me',
    placeholderNote: 'angelolandrade@proton.me',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    subtitle: '@angelinogelinho',
    href: 'https://www.instagram.com/angelinogelinho/',
    placeholderNote: '@angelinogelinho',
  },
  {
    id: 'github',
    label: 'GitHub',
    subtitle: 'github.com/angeloriano',
    href: 'https://github.com/angeloriano',
    placeholderNote: '@angeloriano',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    subtitle: 'Trajetória profissional e conexões',
    href: null,
    placeholderNote: 'Configure seu /in/perfil em src/data/siteContent.ts',
  },
];
