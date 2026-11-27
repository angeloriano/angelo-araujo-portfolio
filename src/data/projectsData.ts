export type ProjectCategory =
  | 'Todos'
  | 'Educação & Jogos'
  | 'Inteligência Artificial'
  | 'Sistemas & Web';

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  technologies: string[];
  url?: string;
  status: 'live' | 'in_development';
  accent: 'amber' | 'navy' | 'tech' | 'emerald';
  visualMotif: 'flight' | 'magic' | 'language' | 'guardian' | 'workspace' | 'print' | 'shield';
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Educação & Jogos',
  'Inteligência Artificial',
  'Sistemas & Web',
];

/**
 * Estrutura extensível de projetos:
 * para adicionar novos projetos ao portfólio, basta incluir um novo item neste array.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'voo-matematico',
    name: 'Top Sum · Voo Matemático',
    subtitle: 'Jogo de voo matemático 3D no navegador',
    description:
      'Experiência interativa em 3D que une cálculo mental, ritmo e estado de fluxo: o jogador pilota escolhendo a resposta certa, emenda sequências e pode desafiar amigos diretamente sem instalar nada.',
    category: 'Educação & Jogos',
    technologies: ['React', 'Three.js / WebGL', 'Gamificação', 'Educação Matemática'],
    url: 'https://voomatematico.lovable.app',
    status: 'live',
    accent: 'amber',
    visualMotif: 'flight',
  },
  {
    id: 'matemagika',
    name: 'Matemágika',
    subtitle: 'Jogo educativo de raciocínio rápido e duelos online',
    description:
      'Aventura gamificada para treinar agilidade matemática com fases progressivas em modo single-player, duelos multiplayer online, personagens colecionáveis e ranking global.',
    category: 'Educação & Jogos',
    technologies: ['React', 'TypeScript', 'Multiplayer', 'Design Educacional'],
    url: 'https://matemagika.lovable.app',
    status: 'live',
    accent: 'navy',
    visualMotif: 'magic',
  },
  {
    id: 'lingoor',
    name: 'Lingo',
    subtitle: 'Plataforma interativa para aprender idiomas',
    description:
      'Aplicação educacional voltada para prática diária e aprendizado acessível de novos idiomas, estruturada em lições curtas, feedback imediato e progresso contínuo.',
    category: 'Educação & Jogos',
    technologies: ['React', 'Tailwind CSS', 'Aprendizagem Ativa', 'UX Educacional'],
    url: 'https://lingoor.lovable.app',
    status: 'live',
    accent: 'emerald',
    visualMotif: 'language',
  },
  {
    id: 'angeloriano-guardian-ai',
    name: 'Angeloriano · Guardian AI',
    subtitle: 'Assistente educacional inteligente e acolhedor',
    description:
      'Assistente baseado em Inteligência Artificial desenvolvido para apoiar estudantes em suas dúvidas acadêmicas de forma segura, didática, estruturada e acolhedora.',
    category: 'Inteligência Artificial',
    technologies: ['Inteligência Artificial', 'Prompt Design', 'Educação', 'React'],
    url: 'https://domingos-guardian-ai.lovable.app',
    status: 'live',
    accent: 'tech',
    visualMotif: 'guardian',
  },
  {
    id: 'flowspace',
    name: 'Flowspace',
    subtitle: 'Espaço de trabalho colaborativo com IA',
    description:
      'Plataforma para reunir projetos, documentos, wikis e equipes em um só lugar, com editor em blocos, páginas aninhadas e comandos de IA mantendo o controle dos dados.',
    category: 'Sistemas & Web',
    technologies: ['React', 'Comandos de IA', 'Editor em Blocos', 'Produtividade'],
    url: 'https://flowyspace.lovable.app',
    status: 'live',
    accent: 'navy',
    visualMotif: 'workspace',
  },
  {
    id: 'grafica-livre',
    name: 'Gráfica Livre',
    subtitle: 'Sistema completo de gestão para gráficas rápidas',
    description:
      'Aplicação web de gestão operacional e financeira com geração de orçamentos, faturas com PIX, fluxo de produção em kanban e relatórios práticos.',
    category: 'Sistemas & Web',
    technologies: ['React', 'TypeScript', 'Kanban', 'Gestão & Automação'],
    url: 'https://grafica-livre.lovable.app',
    status: 'live',
    accent: 'amber',
    visualMotif: 'print',
  },
  {
    id: 'sentinela-ai',
    name: 'Sentinela AI',
    subtitle: 'Segurança e análise inteligente de ameaças digitais',
    description:
      'Iniciativa autoral voltada à análise inteligente de riscos, leitura contextual de sinais e apoio à proteção digital utilizando modelos de Inteligência Artificial.',
    category: 'Inteligência Artificial',
    technologies: ['Inteligência Artificial', 'Análise de Riscos', 'Segurança Digital'],
    status: 'in_development',
    accent: 'tech',
    visualMotif: 'shield',
  },
];
