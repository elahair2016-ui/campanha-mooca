export const INTEREST_FORM_URL = 'https://forms.gle/dVnng9j8MbtoSsn58';

export interface ApartmentTypology {
  id: 'tipo-118' | 'tipo-142' | 'cobertura-228';
  tabLabel: string;
  title: string;
  subtitle: string;
  area: string;
  terraceArea: string;
  suites: string;
  parking: string;
  sunOrientation: string;
  condoEstimate: string;
  priceFrom: string;
  availability: string;
  highlights: string[];
  rooms: {
    name: string;
    dimensions: string;
  }[];
}

export const HERO_FACTS = [
  {
    value: '118 a 228 m²',
    label: 'Área privativa',
    detail: 'Plantas lineares e duplex',
  },
  {
    value: '2 a 4 Suítes',
    label: 'Configuração interna',
    detail: 'Opções de living ampliado',
  },
  {
    value: '2 a 3 Vagas',
    label: 'Garagem determinada',
    detail: 'Tomada individual 7,4 kW',
  },
  {
    value: 'Dezembro 2027',
    label: 'Previsão de entrega',
    detail: 'Obra em fase de estrutura',
  },
];

export const ARCHITECTURAL_PILLARS = [
  {
    index: '01.',
    title: 'Iluminação Natural e Ventilação Cruzada',
    description:
      'Caixilhos do piso ao teto com 2,95 m de pé-direito livre ampliam a entrada de luz natural e mantêm conforto térmico constante em todas as estações.',
  },
  {
    index: '02.',
    title: 'Desempenho Acústico Classe A',
    description:
      'Laje maciça de 22 cm, manta acústica sob o contrapiso e vidros laminados duplos garantem silêncio absoluto mesmo no eixo urbano dos Jardins.',
  },
  {
    index: '03.',
    title: 'Terraço Nivelado ao Living',
    description:
      'Piso contínuo sem degraus integra a sala de estar ao terraço gourmet, equipado com ponto de gás natural, exaustão mecânica e floreira irrigada.',
  },
  {
    index: '04.',
    title: 'Infraestrutura Pronta para Automação',
    description:
      'Fechadura biométrica, persianas motorizadas nas suítes, cabeamento estruturado em todos os ambientes e medição individualizada de água e energia.',
  },
];

export const APARTMENT_TYPOLOGIES: ApartmentTypology[] = [
  {
    id: 'tipo-118',
    tabLabel: '118 m² · 2 Suítes',
    title: 'Residência Jardim — Planta Tipo A',
    subtitle: '2 Suítes · Lavabo · Terraço Gourmet · 2 Vagas',
    area: '118 m²',
    terraceArea: '19 m²',
    suites: '2 Suítes',
    parking: '2 Vagas determinadas',
    sunOrientation: 'Face Norte / Manhã',
    condoEstimate: 'R$ 1.480 / mês',
    priceFrom: 'R$ 2.190.000',
    availability: '6 unidades disponíveis (4º ao 12º andar)',
    highlights: [
      'Living integrado de 42 m² com acesso direto à varanda gourmet',
      'Suíte master com espaço dedicado para closet e cuba dupla',
      'Cozinha americana com ventilação natural e área de serviço isolada',
      'Depósito privativo de 4 m² no subsolo incluído na matrícula',
    ],
    rooms: [
      {name: 'Living e Jantar', dimensions: '7,40 × 4,50 m'},
      {name: 'Terraço Gourmet', dimensions: '5,20 × 3,65 m'},
      {name: 'Suíte Master', dimensions: '4,80 × 3,70 m'},
      {name: 'Suíte 02', dimensions: '3,60 × 3,30 m'},
    ],
  },
  {
    id: 'tipo-142',
    tabLabel: '142 m² · 3 Suítes',
    title: 'Residência Panorâmica — Planta Tipo B',
    subtitle: '3 Suítes · Hall Privativo · Home Office · 2 Vagas',
    area: '142 m²',
    terraceArea: '24 m²',
    suites: '3 Suítes',
    parking: '2 Vagas + Box EV',
    sunOrientation: 'Face Norte / Poente',
    condoEstimate: 'R$ 1.790 / mês',
    priceFrom: 'R$ 2.680.000',
    availability: '4 unidades disponíveis (9º ao 19º andar)',
    highlights: [
      'Elevador social com leitura biométrica e hall exclusivo por unidade',
      'Possibilidade de reversão da 3ª suíte para sala íntima ou escritório',
      'Despensa fechada e lavabo social com bancada em mármore Paraná',
      'Vista definitiva para a copa das árvores do Parque Trianon',
    ],
    rooms: [
      {name: 'Living Estendido', dimensions: '8,20 × 4,80 m'},
      {name: 'Terraço Gourmet', dimensions: '6,10 × 3,90 m'},
      {name: 'Suíte Master', dimensions: '5,10 × 3,90 m'},
      {name: 'Suítes 02 e 03', dimensions: '3,75 × 3,40 m'},
    ],
  },
  {
    id: 'cobertura-228',
    tabLabel: '228 m² · Cobertura',
    title: 'Cobertura Duplex — Coleção Rooftop',
    subtitle: '4 Suítes · Solarium Privativo · Piscina · 3 Vagas',
    area: '228 m²',
    terraceArea: '56 m²',
    suites: '4 Suítes',
    parking: '3 Vagas determinadas',
    sunOrientation: '360° Panorama',
    condoEstimate: 'R$ 2.850 / mês',
    priceFrom: 'R$ 4.490.000',
    availability: '2 últimas unidades (22º e 23º pavimentos)',
    highlights: [
      'Pavimento inferior íntimo com 4 suítes plenas e estar familiar',
      'Pavimento superior social com pé-direito duplo e deck descoberto',
      'Piscina privativa aquecida com vista panorâmica do horizonte',
      'Copa de apoio completa junto ao lounge externo coberto',
    ],
    rooms: [
      {name: 'Lounge Superior', dimensions: '9,40 × 5,20 m'},
      {name: 'Deck e Piscina', dimensions: '8,80 × 6,35 m'},
      {name: 'Suíte Master', dimensions: '5,80 × 4,30 m'},
      {name: 'Home Theater / 4ª Suíte', dimensions: '4,20 × 3,80 m'},
    ],
  },
];

export const NEIGHBORHOOD_PROXIMITY = [
  {place: 'Parque Trianon', category: 'Área verde', distance: '3 min a pé · 240 m'},
  {place: 'Estação Consolação (Linha Verde)', category: 'Mobilidade', distance: '5 min a pé · 410 m'},
  {place: 'Rua Oscar Freire', category: 'Gastronomia e comércio', distance: '4 min a pé · 350 m'},
  {place: 'Hospital Sírio-Libanês', category: 'Saúde', distance: '7 min de carro · 1,8 km'},
  {place: 'Colégio Dante Alighieri', category: 'Educação', distance: '6 min a pé · 490 m'},
];
