import type { MaterialsMode } from '../types'

export interface QuoteTemplate {
  id: string
  name: string
  summary: string
  icon: 'zap' | 'droplets' | 'paint' | 'hammer' | 'wrench'
  serviceType: string
  standards: string
  steps: Array<{ title: string; details: string }>
  exclusions: string[]
  payment?: string
  materialsMode?: MaterialsMode
  deadline?: string
}

export const TEMPLATES: QuoteTemplate[] = [
  {
    id: 'eletrica',
    name: 'Elétrica residencial',
    summary: 'Quadro, circuitos, tomadas, iluminação e testes.',
    icon: 'zap',
    serviceType: 'Instalação e reforma elétrica',
    standards: 'ABNT NBR 5410 — Instalações elétricas de baixa tensão',
    steps: [
      {
        title: 'Quadro de distribuição e proteção',
        details: [
          'Organização e identificação dos circuitos existentes',
          'Instalação ou substituição de disjuntores',
          'Instalação de DR e DPS, quando previstos no escopo',
        ].join('\n'),
      },
      {
        title: 'Pontos de tomada e iluminação',
        details: [
          'Passagem de cabos e instalação de tomadas',
          'Instalação de interruptores e pontos de iluminação',
          'Identificação dos circuitos e acabamento dos pontos',
        ].join('\n'),
      },
      {
        title: 'Testes e entrega',
        details: [
          'Teste de continuidade e isolamento dos circuitos',
          'Verificação dos dispositivos de proteção',
          'Entrega com orientação de uso ao cliente',
        ].join('\n'),
      },
    ],
    exclusions: [
      'Materiais elétricos (cabos, disjuntores, tomadas, luminárias e afins)',
      'Reparos em alvenaria, gesso e pintura após a execução',
      'Adequação do padrão de entrada e tratativas com a concessionária',
      'Laudo técnico com ART de engenheiro eletricista',
    ],
    materialsMode: 'cliente',
    deadline: '5 a 8 dias úteis',
  },
  {
    id: 'hidraulica',
    name: 'Hidráulica',
    summary: 'Água fria, esgoto, louças, metais e testes de estanqueidade.',
    icon: 'droplets',
    serviceType: 'Instalação e reparo hidráulico',
    standards: 'ABNT NBR 5626 — Instalações prediais de água fria',
    steps: [
      {
        title: 'Rede de água fria',
        details: [
          'Instalação e substituição de tubulação',
          'Execução de pontos de água e conexões',
          'Teste de pressão e verificação de vazamentos',
        ].join('\n'),
      },
      {
        title: 'Rede de esgoto e drenagem',
        details: [
          'Instalação de tubulação e definição de caimentos',
          'Conexão de caixas de inspeção e ralos',
          'Teste de estanqueidade da rede',
        ].join('\n'),
      },
      {
        title: 'Louças, metais e acabamento',
        details: [
          'Instalação de vasos, lavatórios e torneiras',
          'Vedação e ajustes finais',
          'Limpeza e entrega do local',
        ].join('\n'),
      },
    ],
    exclusions: [
      'Materiais hidráulicos (tubos, conexões, registros e afins)',
      'Louças, metais e acessórios de acabamento',
      'Quebra e recomposição de alvenaria, piso ou revestimento',
      'Desobstrução da rede pública e serviços da concessionária',
    ],
    materialsMode: 'cliente',
    deadline: '3 a 6 dias úteis',
  },
  {
    id: 'pintura',
    name: 'Pintura',
    summary: 'Preparação, massa corrida, duas demãos e acabamento.',
    icon: 'paint',
    serviceType: 'Pintura residencial',
    standards: 'Especificações técnicas do fabricante da tinta',
    steps: [
      {
        title: 'Preparação e proteção',
        details: [
          'Proteção de piso, móveis e esquadrias',
          'Correção de trincas e falhas na superfície',
          'Lixamento e aplicação de selador',
        ].join('\n'),
      },
      {
        title: 'Massa e nivelamento',
        details: [
          'Aplicação de massa corrida',
          'Lixamento e correção de imperfeições',
        ].join('\n'),
      },
      {
        title: 'Pintura e acabamento',
        details: [
          'Aplicação de duas demãos de tinta',
          'Recortes, cantos e detalhes',
          'Limpeza final e entrega',
        ].join('\n'),
      },
    ],
    exclusions: [
      'Tintas, massas, seladores e materiais de pintura',
      'Andaimes, plataformas ou equipamentos de acesso especial',
      'Remoção e remontagem de móveis e objetos',
      'Reparos estruturais, gesso e textura',
    ],
    materialsMode: 'cliente',
    deadline: '7 a 12 dias úteis',
  },
  {
    id: 'reforma',
    name: 'Reforma e alvenaria',
    summary: 'Demolição, paredes, instalações, laje, reboco e revestimentos.',
    icon: 'hammer',
    serviceType: 'Reforma e alvenaria',
    standards: '',
    steps: [
      {
        title: 'Demolição e preparação',
        details: [
          'Remoção de revestimentos e entulho',
          'Remoção de reboco com regularização de base',
          'Demolição de paredes ou estruturas previstas',
        ].join('\n'),
      },
      {
        title: 'Alvenaria e infraestrutura',
        details: [
          'Execução de alvenaria e mureta',
          'Laje e impermeabilização de áreas molhadas',
          'Tratamento de trincas e regularização',
        ].join('\n'),
      },
      {
        title: 'Revestimentos e acabamento',
        details: [
          'Assentamento de pisos e revestimentos',
          'Reboco, rodapés e acabamentos',
          'Pintura, textura e acabamento final',
        ].join('\n'),
      },
    ],
    exclusions: [
      'Materiais de construção e acabamento',
      'Projeto arquitetônico, estrutural e legalizações',
      'Esquadrias, marcenaria e instalações especiais',
      'Remoção de entulho além do volume previsto',
    ],
    materialsMode: 'cliente',
    deadline: '20 a 40 dias',
  },
  {
    id: 'alvenaria',
    name: 'Alvenaria e construção civil',
    summary: 'Laje, alvenaria, reboco, impermeabilização e tratamento de trincas.',
    icon: 'hammer',
    serviceType: 'Alvenaria e construção civil',
    standards: '',
    steps: [
      {
        title: 'Laje e fundação',
        details: [
          'Execução da laje e infraestrutura',
          'Regularização e planejamento do canteiro',
          'Controle de qualidade e testes',
        ].join('\n'),
      },
      {
        title: 'Alvenaria de paredes',
        details: [
          'Execução de paredes e alvenaria',
          'Instalações elétricas e hidráulicas previstas',
          'Impermeabilização e vedação',
        ].join('\n'),
      },
      {
        title: 'Reboco e acabamento',
        details: [
          'Aplicação de reboco e acabamento',
          'Tratamento de trincas e regularização',
          'Textura, pintura e limpeza final',
        ].join('\n'),
      },
    ],
    exclusions: [
      'Materiais de construção e acabamento',
      'Projeto estrutural e legalizações',
      'Esquadrias, marcenaria e instalações especiais',
    ],
    materialsMode: 'cliente',
    deadline: '30 a 60 dias',
  },
  {
    id: 'gerais',
    name: 'Serviços gerais',
    summary: 'Manutenção, pequenos reparos, ajustes e limpeza.',
    icon: 'wrench',
    serviceType: 'Serviços gerais e manutenção',
    standards: '',
    steps: [
      {
        title: 'Reparos e manutenção',
        details: [
          'Pequenos reparos civis e ajustes',
          'Fixação de peças, prateleiras e acessórios',
          'Correções pontuais de alvenaria e pintura',
        ].join('\n'),
      },
      {
        title: 'Acabamento e limpeza',
        details: [
          'Acabamento dos serviços executados',
          'Revisão e testes finais',
          'Limpeza das áreas atendidas',
        ].join('\n'),
      },
    ],
    exclusions: [
      'Materiais e peças necessários aos reparos',
      'Serviços de terceiros (elétrica, hidráulica ou marcenaria especializada)',
      'Andaimes e equipamentos de acesso especial',
    ],
    materialsMode: 'cliente',
    deadline: '2 a 5 dias úteis',
  },
]
