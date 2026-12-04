/**
 * ARQUIVO CENTRAL DE CONTEÚDO DO SITE.
 *
 * Para atualizar telefone, endereço, redes sociais, profissionais ou especialidades,
 * edite somente este arquivo. Campos marcados com "PENDENTE" devem ser preenchidos
 * com as informações oficiais da clínica antes da publicação.
 */

export const clinica = {
  nome: 'Clínica Equilíbrio Vital',
  nomeCurto: 'Equilíbrio Vital',

  /** Domínio definitivo do site, sem barra final. Usado em SEO, sitemap e Open Graph. */
  siteUrl: 'https://www.equilibriovitalclinica.com.br',

  /** WhatsApp oficial: código do país + DDD + número, somente dígitos. */
  whatsappNumero: '5594984501924',
  whatsappExibicao: '(94) 98450-1924',

  endereco: {
    logradouro: 'Rua Lauro Corona, 42',
    bairro: 'Bairro da Paz',
    cidade: 'Parauapebas',
    uf: 'PA',
  },

  /** Usado no Google Maps e na rota. Não inserir coordenadas inventadas. */
  get enderecoCompleto() {
    return `${this.endereco.logradouro}, ${this.endereco.bairro}, ${this.endereco.cidade} - ${this.endereco.uf}`
  },

  /** Deixe vazio ("") para ocultar o link. Ex.: "https://www.instagram.com/perfil" */
  instagram: '',

  /** Horário de funcionamento informado pela clínica. Deixe "" para exibir um aviso de pendência. */
  horario: '24 horas, todos os dias',

  apresentacao:
    'Um espaço dedicado à saúde emocional, ao desenvolvimento humano e ao cuidado individualizado.',

  historia:
    'A Clínica Equilíbrio Vital nasceu com o propósito de promover saúde, bem-estar e desenvolvimento humano por meio de um atendimento acolhedor, ético e humanizado. Acreditamos que cada pessoa possui uma história única e merece ser cuidada com atenção, respeito e dedicação. Em Parauapebas, trabalhamos para oferecer um espaço de acolhimento, escuta e transformação para crianças, adolescentes, adultos e famílias.',
  missao:
    'Promover saúde emocional, desenvolvimento e qualidade de vida, oferecendo atendimento psicológico, neuropsicológico e psicopedagógico com ética, responsabilidade e acolhimento, respeitando a individualidade e as necessidades de cada paciente.',
  visao:
    'Ser referência em saúde mental e desenvolvimento humano em Parauapebas e região, reconhecida pela qualidade dos serviços, pelo compromisso com as pessoas e pela excelência no cuidado humanizado.',
  valores: [
    { titulo: 'Acolhimento', descricao: 'Receber cada pessoa com empatia, atenção e respeito.' },
    { titulo: 'Ética', descricao: 'Atuar com responsabilidade, sigilo e compromisso profissional.' },
    { titulo: 'Humanização', descricao: 'Enxergar cada paciente em sua individualidade.' },
    { titulo: 'Respeito', descricao: 'Valorizar as diferenças e a história de cada pessoa.' },
    { titulo: 'Compromisso', descricao: 'Buscar qualidade e evolução contínua nos atendimentos.' },
    { titulo: 'Inclusão', descricao: 'Promover respeito à diversidade e às diferentes formas de desenvolvimento.' },
  ],
  compromisso:
    'Nosso compromisso é cuidar de pessoas, não apenas de sintomas. Trabalhamos para proporcionar um ambiente seguro, acolhedor e confiável, onde cada paciente possa ser ouvido, compreendido e acompanhado em sua jornada. Acreditamos que o cuidado transforma vidas e que cada passo em direção ao equilíbrio merece atenção e valorização.',
}

export type Especialidade = {
  id: string
  nome: string
  descricao: string
  icone: 'brain' | 'book' | 'puzzle' | 'target'
}

export const especialidades: Especialidade[] = [
  {
    id: 'psicologia-clinica',
    nome: 'Psicologia clínica',
    descricao:
      'Acolhimento e acompanhamento psicológico para questões emocionais e de comportamento, em atendimento individual.',
    icone: 'brain',
  },
  {
    id: 'psicopedagogia',
    nome: 'Psicopedagogia',
    descricao:
      'Apoio ao processo de aprendizagem, com foco em dificuldades escolares e no desenvolvimento de estratégias de estudo.',
    icone: 'book',
  },
  {
    id: 'aba-na-pratica',
    nome: 'ABA na prática',
    descricao:
      'Intervenção baseada na análise do comportamento aplicada, planejada individualmente para cada pessoa.',
    icone: 'target',
  },
]

export const servicos: string[] = [
  'Avaliação e acompanhamento infantil',
  'Psicoterapia para adolescentes',
  'Atendimento psicológico para adultos',
  'Avaliação neuropsicológica',
  'Atenção, aprendizagem e comportamento',
  'Acompanhamento familiar',
  'Terapia de casais',
  'Orientação emocional',
]

export type Profissional = {
  nome: string
  cargo: string
  registro: string
  areas: string[]
  /** Caminho da foto em /public/images, ou null enquanto não houver foto. */
  foto: string | null
}

/** Equipe informada pela clínica. Confirmar os registros CRP antes da publicação. */
export const profissionais: Profissional[] = [
  {
    nome: 'Francilene Pereira',
    cargo: 'Psicóloga',
    registro: 'CRP 10/11050',
    areas: [
      'Psicologia clínica cognitivo-comportamental',
      'Neuropsicologia',
      'Ansiedade e estresse',
      'Regulação emocional',
      'Atendimento a crianças, adolescentes e adultos',
      'Avaliação e intervenção em TDAH e TEA',
      'Pedagogia, psicopedagogia e educação especial',
    ],
    foto: '/images/equipe-francilene-pereira.jpg',
  },
  {
    nome: 'Vivia Reis',
    cargo: 'Psicóloga',
    registro: 'CRP 10/11834',
    areas: [
      'Psicologia e pedagogia',
      'ABA',
      'Neuropsicologia',
      'Psicologia infantil',
      'Terapia cognitivo-comportamental',
      'Psicologia e sexualidade',
    ],
    foto: '/images/equipe-vivia-reis.jpg',
  },
  {
    nome: 'Cristina Moreira',
    cargo: 'Psicóloga',
    registro: 'CRP 10/11466',
    areas: [
      'Terapia cognitivo-comportamental',
      'Psicofarmacologia',
      'Psicopatologia',
      'Suicidologia',
      'Saúde mental e psicologia social',
      'TEA e análise do comportamento aplicada (AB)',
      'Neuropsicologia e psicopedagogia',
    ],
    foto: '/images/equipe-cristina-moreira.jpg',
  },
]

export type FotoGaleria = {
  src: string
  alt: string
  /** Proporção visual do enquadramento na galeria. */
  formato: 'paisagem' | 'retrato'
}

export const galeria: FotoGaleria[] = [
  {
    src: '/images/sala-azul.jpg',
    alt: 'Sala de atendimento com poltronas azuis e mural de flores',
    formato: 'paisagem',
  },
  {
    src: '/images/recepcao.jpg',
    alt: 'Recepção da clínica com o logotipo na parede',
    formato: 'retrato',
  },
  {
    src: '/images/consultorio-rosa.jpg',
    alt: 'Consultório com poltronas bege, mesa de atendimento e painel decorativo em tons de rosa',
    formato: 'paisagem',
  },
  {
    src: '/images/sala-verde.jpg',
    alt: 'Sala de atendimento com mural de flores em tons de verde e rosa',
    formato: 'paisagem',
  },
  {
    src: '/images/sala-espera.jpg',
    alt: 'Sala de espera com mural de flor amarela e cadeiras de espera',
    formato: 'retrato',
  },
  {
    src: '/images/recepcao-balcao.jpg',
    alt: 'Recepção com balcão de atendimento e sala de espera',
    formato: 'paisagem',
  },
]

export const navegacao = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'A clínica' },
  { id: 'especialidades', label: 'Especialidades' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'profissionais', label: 'Profissionais' },
  { id: 'espaco', label: 'Nosso espaço' },
  { id: 'contato', label: 'Contato' },
] as const
