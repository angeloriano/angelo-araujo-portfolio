export type ArticleCategory =
  | 'Todas'
  | 'Educação'
  | 'Inteligência Artificial'
  | 'Tecnologia'
  | 'Comportamento humano'
  | 'Matemática'
  | 'Inovação';

export interface ArticleItem {
  id: string;
  title: string;
  category: Exclude<ArticleCategory, 'Todas'>;
  readTime: string;
  summary: string;
  paragraphs: string[];
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Todas',
  'Educação',
  'Inteligência Artificial',
  'Tecnologia',
  'Comportamento humano',
  'Matemática',
  'Inovação',
];

/**
 * Estrutura preparada para futuras publicações e ensaios autorais.
 * Para publicar um novo texto, basta adicionar um objeto neste array.
 */
export const ARTICLES_DATA: ArticleItem[] = [
  {
    id: 'aprender-alem-da-tecnica',
    title: 'Por que ensinar Matemática também é escutar pessoas',
    category: 'Matemática',
    readTime: '4 min de leitura',
    summary:
      'O que mais de duas décadas em sala de aula revelam sobre bloqueios emocionais, curiosidade e o papel dos vínculos na aprendizagem matemática.',
    paragraphs: [
      'Durante muitos anos, a dificuldade em Matemática foi tratada como uma questão puramente cognitiva ou de repetição de exercícios. No entanto, quem acompanha estudantes de perto percebe rapidamente que boa parte das barreiras nasce no campo emocional.',
      'A forma como alguém se relaciona com o erro, com o tempo de pensar e com o olhar do outro define o quanto se sente autorizado a explorar um problema novo. Quando o ambiente acolhe a dúvida sem julgamento, o raciocínio lógico floresce.',
      'É justamente nesse ponto que a escuta inspirada pela Psicanálise dialoga com a didática: antes de apresentar uma fórmula, é preciso compreender o sujeito que tenta aprendê-la.',
    ],
  },
  {
    id: 'ia-como-extensao-criativa',
    title: 'Inteligência Artificial como oficina de criação educacional',
    category: 'Inteligência Artificial',
    readTime: '5 min de leitura',
    summary:
      'Como educadores e criadores podem usar ferramentas de IA e desenvolvimento ágil para transformar ideias pedagógicas em jogos e aplicativos reais.',
    paragraphs: [
      'A chegada de modelos avançados de Inteligência Artificial abriu uma oportunidade rara para quem sempre teve ideias de projetos educacionais, mas encontrava barreiras técnicas para tirá-las do papel.',
      'Ao combinar repertório pedagógico com prototipação assistida por IA, é possível testar jogos de cálculo mental, assistentes de estudo e sistemas interativos em ciclos muito mais curtos — observando o uso real e refinando cada detalhe.',
      'Mais do que automatizar tarefas, a tecnologia ganha sentido quando amplia a capacidade humana de imaginar, construir e compartilhar conhecimento.',
    ],
  },
  {
    id: 'emocoes-e-jogos-educacionais',
    title: 'Jogos, estado de fluxo e o prazer de resolver problemas',
    category: 'Educação',
    readTime: '4 min de leitura',
    summary:
      'Quando o desafio encontra a medida certa de autonomia, o jogo deixa de ser apenas distração e se torna um laboratório vivo de pensamento.',
    paragraphs: [
      'Um bom jogo educacional não tenta disfarçar o conteúdo com recompensas vazias; ele transforma o próprio desafio cognitivo em parte da diversão.',
      'Quando o ritmo respeita a curva de atenção do estudante — oferecendo feedback imediato e desafios graduais — surge o engajamento genuíno. O erro deixa de paralisar e passa a orientar a próxima tentativa.',
      'Projetos como o Voo Matemático e o Matemágika nascem dessa convicção: unir clareza matemática, estética envolvente e dinamismo digital.',
    ],
  },
  {
    id: 'comportamento-e-tecnologia',
    title: 'Entre telas e subjetividade: o humano no centro da inovação',
    category: 'Comportamento humano',
    readTime: '4 min de leitura',
    summary:
      'Refletindo sobre atenção, vínculos e autoconhecimento em uma época marcada pela velocidade das interfaces e pela presença crescente da IA.',
    paragraphs: [
      'Cada ferramenta digital carrega uma visão implícita sobre quem vai usá-la. Sistemas pensados apenas para prender atenção produzem pressa e fadiga; ferramentas desenhadas com sensibilidade respeitam o ritmo do pensamento.',
      'Olhar para o comportamento humano nos lembra que tecnologia, por mais sofisticada que seja, continua sendo mediada por desejos, medos, hábitos e relações.',
      'Inovar com responsabilidade significa perguntar constantemente: o que essa solução desperta nas pessoas que a utilizam?',
    ],
  },
  {
    id: 'arquitetura-no-code-e-sistemas',
    title: 'Do problema real ao produto digital: aprendizados com sistemas e automação',
    category: 'Tecnologia',
    readTime: '5 min de leitura',
    summary:
      'Como o pensamento estruturado da Matemática ajuda a modelar fluxos, bancos de dados, automações e experiências web funcionais.',
    paragraphs: [
      'Construir um sistema útil exige antes de tudo clareza de estrutura: identificar entradas, regras, exceções e o caminho mais simples entre a necessidade do usuário e o resultado.',
      'Mesmo utilizando abordagens no-code, low-code ou desenvolvimento assistido por IA, o rigor lógico continua sendo o alicerce que separa um protótipo frágil de uma solução confiável.',
      'De gestores operacionais como o Gráfica Livre a ambientes colaborativos como o Flowspace, cada projeto consolida uma ponte prática entre ideia e execução.',
    ],
  },
  {
    id: 'curiosidade-como-metodo',
    title: 'A curiosidade permanente como fio condutor de uma trajetória múltipla',
    category: 'Inovação',
    readTime: '3 min de leitura',
    summary:
      'Por que Educação, Psicanálise e Tecnologia não são caminhos separados, mas ângulos diferentes da mesma pergunta sobre como aprendemos e criamos.',
    paragraphs: [
      'À primeira vista, ensinar Matemática, estudar Psicanálise e desenvolver aplicações com Inteligência Artificial podem parecer mundos distantes. Na prática, eles conversam todos os dias.',
      'A Matemática organiza o pensamento; a Psicanálise aprofunda a compreensão sobre as pessoas; a Tecnologia transforma ideias em instrumentos concretos de alcance coletivo.',
      'É nessa interseção que sigo pesquisando, ensinando e construindo novos projetos.',
    ],
  },
];
