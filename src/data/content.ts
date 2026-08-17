import { BenefitItem, CategoryInfo, CoverageRegion, FaqItem, GalleryPhoto, InsuranceFeature, LicenseePerk, StepItem, TelecomPlan } from '../types';

export const IMAGES = {
  officialLogo: "https://i.postimg.cc/kX93MYSs/Chat-GPT-Image-16-de-ago-de-2026-20-28-57.png",
  heroCarlos: "https://i.postimg.cc/gjZyLK6b/Whats-App-Image-2026-08-16-at-18-32-01-(1).jpg",
  heroCarlosMainBanner: "https://i.postimg.cc/gjZyLK6b/Whats-App-Image-2026-08-16-at-18-32-01-(1).jpg",
  heroAndAbout: "https://i.postimg.cc/gjZyLK6b/Whats-App-Image-2026-08-16-at-18-32-01-(1).jpg",
  benefitsHighlight: "https://i.postimg.cc/6qvV4hGX/Whats-App-Image-2026-08-16-at-18-32-00.jpg",
  partnershipVibra: "https://i.postimg.cc/Y0WNLxmM/Whats-App-Image-2026-08-16-at-18-32-01.jpg",
  urgencyAttention: "https://i.postimg.cc/yd5XNGWH/Whats-App-Image-2026-08-16-at-18-32-10.jpg",
  
  // Flyers & Product graphics matching user uploads
  telecomPlansFlyer: "https://i.postimg.cc/6qvV4hGX/Whats-App-Image-2026-08-16-at-18-32-00.jpg",
  coverageMapFlyer: "https://i.postimg.cc/Y0WNLxmM/Whats-App-Image-2026-08-16-at-18-32-01.jpg",
  insuranceBpCar: "https://i.postimg.cc/QtPkMzVj/Whats-App-Image-2026-08-16-at-18-32-09.jpg",
  insuranceBpGusttavo: "https://i.postimg.cc/1Xq0VKNZ/Whats-App-Image-2026-08-16-at-18-32-07.jpg",
  licenseeFlyer: "https://i.postimg.cc/0Q3dN4r8/Whats-App-Image-2026-08-16-at-18-32-08.jpg",
  conexaoGreenFlyer: "https://i.postimg.cc/hjwbGYhP/Whats-App-Image-2026-08-16-at-18-32-09-(1).jpg",
  howToReduceFlyer: "https://i.postimg.cc/W3K64ytN/Whats-App-Image-2026-08-16-at-18-32-09-(2).jpg",
  carlosAllProductsFlyer: "https://i.postimg.cc/yd5XNGWH/Whats-App-Image-2026-08-16-at-18-32-10.jpg",

  instagram: [
    {
      id: "ig-1",
      url: "https://i.postimg.cc/QtPkMzVj/Whats-App-Image-2026-08-16-at-18-32-09.jpg",
      caption: "Mais um cliente economizando todo mês com energia sustentável sem gastar 1 centavo com placas! 💡🌿",
      tag: "Economia Real"
    },
    {
      id: "ig-2",
      url: "https://i.postimg.cc/1Xq0VKNZ/Whats-App-Image-2026-08-16-at-18-32-07.jpg",
      caption: "Apresentação e consultoria personalizada para empresas, restaurantes e comércios.",
      tag: "Consultoria Premium"
    },
    {
      id: "ig-3",
      url: "https://i.postimg.cc/0Q3dN4r8/Whats-App-Image-2026-08-16-at-18-32-08.jpg",
      caption: "Redução de custos fixos sem necessidade de gastar com instalação ou manutenção.",
      tag: "Sem Investimento"
    },
    {
      id: "ig-4",
      url: "https://i.postimg.cc/hjwbGYhP/Whats-App-Image-2026-08-16-at-18-32-09-(1).jpg",
      caption: "Fazendas Solares parceiras gerando créditos diretos na conta de luz dos nossos clientes.",
      tag: "Fazendas Solares"
    },
    {
      id: "ig-5",
      url: "https://i.postimg.cc/W3K64ytN/Whats-App-Image-2026-08-16-at-18-32-09-(2).jpg",
      caption: "Famílias e empresários satisfeitos com a facilidade e rapidez do processo 100% digital.",
      tag: "Depoimentos"
    }
  ] as GalleryPhoto[]
};

export interface WhatsAppReview {
  id: string;
  senderName: string;
  roleOrLocation: string;
  avatarUrl: string;
  messageText: string;
  replyText?: string;
  time: string;
  date: string;
  rating: number;
  category: 'energia' | 'telecom' | 'seguros' | 'licenciado';
  categoryBadge: string;
  savingsProof?: string;
  verifiedBadge?: boolean;
}

export const GOOGLE_RATING_DATA = {
  score: "4.9",
  maxScore: "5.0",
  totalReviews: "194",
  ratingCountBreakdown: {
    5: 94,
    4: 6,
    3: 0,
    2: 0,
    1: 0
  },
  certificateBadge: "Certificado Oficial Google Empresas",
  status: "Excelente • Empresa Verificada",
  sellerAudit: "Carlos Lenz - Licenciado Oficial iGreen Energy (MS/Brasil)"
};

export const WHATSAPP_TESTIMONIALS_DATA: WhatsAppReview[] = [
  {
    id: 'wa-1',
    senderName: 'Dr. Roberto Silveira',
    roleOrLocation: 'Campo Grande / MS • Clínica Médica',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    messageText: 'Carlos, boa tarde! Acabou de chegar a fatura da Energisa aqui na clínica com R$ 580,00 de desconto discriminado direto na conta! 👏 Impressionante como foi rápido e não precisei mexer em nada de estrutura. Parabéns pelo atendimento impecável!',
    replyText: 'Grande Dr. Roberto! Fico muito feliz! Essa economia é garantida todos os meses. Conte sempre comigo! ⚡🌿',
    time: '14:32',
    date: 'Ontem',
    rating: 5,
    category: 'energia',
    categoryBadge: 'Conexão Green • Clínica',
    savingsProof: 'Economia de R$ 580/mês comprovada',
    verifiedBadge: true
  },
  {
    id: 'wa-2',
    senderName: 'Mariana Duarte',
    roleOrLocation: 'Dourados / MS • Residência',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    messageText: 'Oi Carlos, passando pra agradecer! Eu moro em apartamento alugado e achava que não podia ter energia solar. Fizemos o cadastro pelo WhatsApp em 3 minutos e a primeira conta já veio com 18% a menos. Valeu mesmo!',
    replyText: 'Show de bola Mariana! O benefício da Lei 14.300 é justamente pra democratizar a energia solar pra quem mora de aluguel ou apê. Tamo junto! 🚀',
    time: '11:15',
    date: 'Terça-feira',
    rating: 5,
    category: 'energia',
    categoryBadge: 'Residência • Apartamento',
    savingsProof: '18% OFF na conta de luz',
    verifiedBadge: true
  },
  {
    id: 'wa-3',
    senderName: 'Eduardo Castro (Panificadora Bella)',
    roleOrLocation: 'Três Lagoas / MS • Padaria & Confeitaria',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    messageText: 'Fala Carlão! Fechamos o balanço do mês aqui da padaria: economizamos R$ 1.940,00 só de energia! Com fornos e câmaras frias o consumo é alto, então esse desconto fez uma diferença brutal no nosso fluxo de caixa. Já te indiquei pro meu irmão que tem pizzaria.',
    replyText: 'Sensacional Eduardo! Obrigado pela indicação e pela confiança no meu trabalho. A padaria vai economizar mais de R$ 23 mil no ano! 💪🔥',
    time: '09:48',
    date: 'Segunda-feira',
    rating: 5,
    category: 'energia',
    categoryBadge: 'Comércio • Padaria',
    savingsProof: 'Economia de R$ 1.940/mês',
    verifiedBadge: true
  },
  {
    id: 'wa-4',
    senderName: 'Lucas Mendes',
    roleOrLocation: 'São Paulo / SP • Usuário iGreen Telecom',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    messageText: 'Carlos, fiz a portabilidade pro Plano Giga 20GB da iGreen Telecom e o 5G é rápido demais aqui em SP! O melhor de tudo: sobrou 8GB do mês passado e acumulou certinho pra esse mês. Nunca mais volto pra operadora tradicional kkkk 📱⚡',
    replyText: 'É isso aí Lucas! A iGreen Telecom não deixa você perder o que pagou. Internet acumulada é outro nível! 📲',
    time: '16:05',
    date: '14 de Ago',
    rating: 5,
    category: 'telecom',
    categoryBadge: 'iGreen Telecom 5G • 20GB',
    savingsProof: 'Internet 5G que acumula',
    verifiedBadge: true
  },
  {
    id: 'wa-5',
    senderName: 'Juliana Fagundes',
    roleOrLocation: 'Campo Grande / MS • Segurada BP',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    messageText: 'Oi Carlos! Cotei o seguro do meu Renegade com você e fechei na hora! Ficou quase metade do preço das seguradoras antigas e com assistência 24h completa e carro reserva. Atendimento nota 10 pelo Whats!',
    replyText: 'Maravilha Juliana! BP Seguradora registrada na SUSEP e RA1000 no ReclameAQUI. Você está 100% protegida com tranquilidade total. Obrigado! 🚗🛡️',
    time: '18:20',
    date: '12 de Ago',
    rating: 5,
    category: 'seguros',
    categoryBadge: 'BP Seguradora • Auto',
    savingsProof: 'Cotação 40% mais econômica',
    verifiedBadge: true
  },
  {
    id: 'wa-6',
    senderName: 'Fernando Alencar',
    roleOrLocation: 'Cuiabá / MT • Licenciado iGreen',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80',
    messageText: 'Fala Carlos! Bati minha meta de 30 clientes conectados esse mês na minha cidade! O seu treinamento e o suporte que você dá no grupo de WhatsApp destravaram totalmente minhas vendas. As comissões recorrentes caindo todo mês são reais. Gratidão pela mentoria!',
    replyText: 'Você é merecedor Fernandão! Foco total e consistência. Vamos dobrar essa carteira no próximo mês! 🚀💎',
    time: '20:10',
    date: '10 de Ago',
    rating: 5,
    category: 'licenciado',
    categoryBadge: 'Licenciado • Mentoria Carlos',
    savingsProof: 'Renda Recorrente Comprovada',
    verifiedBadge: true
  }
];

export const TELECOM_PLANS: TelecomPlan[] = [
  {
    id: 'start-11gb',
    name: 'Plano Start',
    totalGb: '11 GB',
    baseGb: '6 GB',
    portabilityBonusGb: '+5 GB na portabilidade',
    priceWithPortability: '54,90',
    priceWithoutPortability: '59,90',
    features: [
      'Ligações ILIMITADAS para todo o Brasil',
      'WhatsApp ILIMITADO sem descontar franquia',
      'Internet ACUMULADA (o que não usou acumula)',
      'iGreen Club GRÁTIS com descontos exclusivos',
      'Tecnologia 5G Ultra Veloz'
    ],
    badge: 'Mais Econômico'
  },
  {
    id: 'mega-15gb',
    name: 'Plano Mega',
    totalGb: '15 GB',
    baseGb: '10 GB',
    portabilityBonusGb: '+5 GB na portabilidade',
    priceWithPortability: '59,90',
    priceWithoutPortability: '64,90',
    features: [
      'Ligações ILIMITADAS para todo o Brasil',
      'WhatsApp ILIMITADO sem descontar da franquia',
      'Internet ACUMULADA para o mês seguinte',
      'iGreen Club GRÁTIS com cashbacks',
      'Tecnologia 5G Ultra Veloz'
    ],
    badge: 'Excelente Custo-Benefício'
  },
  {
    id: 'giga-20gb',
    name: 'Plano Giga',
    totalGb: '20 GB',
    baseGb: '15 GB',
    portabilityBonusGb: '+5 GB na portabilidade',
    priceWithPortability: '69,90',
    priceWithoutPortability: '74,90',
    features: [
      'Ligações ILIMITADAS para qualquer operadora',
      'WhatsApp ILIMITADO (mensagens, áudios e vídeos)',
      'Internet ACUMULADA sem desperdício',
      'iGreen Club GRÁTIS incluído',
      'Cobertura Nacional 5G de Alta Performance'
    ],
    isPopular: true,
    badge: 'Mais Vendido 🔥'
  },
  {
    id: 'ultra-28gb',
    name: 'Plano Ultra',
    totalGb: '28 GB',
    baseGb: '23 GB',
    portabilityBonusGb: '+5 GB na portabilidade',
    priceWithPortability: '79,90',
    priceWithoutPortability: '84,90',
    features: [
      'Ligações ILIMITADAS e roaming nacional',
      'WhatsApp ILIMITADO o dia todo',
      'Internet ACUMULADA mês a mês',
      'Acesso ao iGreen Club VIP',
      'Velocidade 5G máxima para streaming e jogos'
    ],
    badge: 'Para Usuários Intensos'
  },
  {
    id: 'infinity-50gb',
    name: 'Plano Infinity',
    totalGb: '50 GB',
    baseGb: '45 GB',
    portabilityBonusGb: '+5 GB na portabilidade',
    priceWithPortability: '99,90',
    priceWithoutPortability: '104,90',
    features: [
      '50 GB de pura velocidade 5G',
      'Ligações e WhatsApp 100% ILIMITADOS',
      'Internet que não expira se não usar',
      'Clube de Benefícios iGreen Club Premium',
      'Sem fidelidade abusiva'
    ],
    badge: 'Máxima Performance'
  }
];

export const COVERAGE_REGIONS: CoverageRegion[] = [
  { uf: 'MS', stateName: 'Mato Grosso do Sul', distributors: ['Energisa MS'], status: 'Ativo' },
  { uf: 'MT', stateName: 'Mato Grosso', distributors: ['Energisa MT'], status: 'Ativo' },
  { uf: 'SP', stateName: 'São Paulo', distributors: ['Energisa', 'CPFL Paulista', 'CPFL Santa Cruz', 'CPFL Piratininga', 'Elektro'], status: 'Ativo' },
  { uf: 'RJ', stateName: 'Rio de Janeiro', distributors: ['Enel RJ', 'Energisa Minas-Rio'], status: 'Ativo' },
  { uf: 'MG', stateName: 'Minas Gerais', distributors: ['CEMIG', 'Energisa MG'], status: 'Ativo' },
  { uf: 'PR', stateName: 'Paraná', distributors: ['COPEL'], status: 'Ativo' },
  { uf: 'SC', stateName: 'Santa Catarina', distributors: ['CELESC'], status: 'Ativo' },
  { uf: 'RS', stateName: 'Rio Grande do Sul', distributors: ['CEEE', 'RGE'], status: 'Ativo' },
  { uf: 'GO', stateName: 'Goiás', distributors: ['Equatorial GO'], status: 'Ativo' },
  { uf: 'BA', stateName: 'Bahia', distributors: ['Neoenergia Coelba'], status: 'Ativo' },
  { uf: 'CE', stateName: 'Ceará', distributors: ['Enel CE'], status: 'Ativo' },
  { uf: 'PE', stateName: 'Pernambuco', distributors: ['Neoenergia Pernambuco'], status: 'Ativo' },
  { uf: 'RN', stateName: 'Rio Grande do Norte', distributors: ['Cosern'], status: 'Ativo' },
  { uf: 'PB', stateName: 'Paraíba', distributors: ['Energisa PB'], status: 'Ativo' },
  { uf: 'AL', stateName: 'Alagoas', distributors: ['Equatorial AL'], status: 'Ativo' },
  { uf: 'SE', stateName: 'Sergipe', distributors: ['Energisa SE'], status: 'Ativo' },
  { uf: 'ES', stateName: 'Espírito Santo', distributors: ['EDP Espírito Santo'], status: 'Ativo' },
  { uf: 'TO', stateName: 'Tocantins', distributors: ['Energisa TO'], status: 'Ativo' },
  { uf: 'PA', stateName: 'Pará', distributors: ['Equatorial PA'], status: 'Ativo' },
  { uf: 'MA', stateName: 'Maranhão', distributors: ['Equatorial MA'], status: 'Ativo' },
  { uf: 'PI', stateName: 'Piauí', distributors: ['Equatorial PI'], status: 'Ativo' },
];

export const INSURANCE_FEATURES: InsuranceFeature[] = [
  {
    title: 'Roubo e Furto',
    description: 'Indenização de até 100% da Tabela FIPE para você não ficar no prejuízo em imprevistos.',
    iconName: 'ShieldAlert'
  },
  {
    title: 'Assistência 24 Horas',
    description: 'Guincho, socorro mecânico, chaveiro, troca de pneus e socorro emergencial em todo o Brasil.',
    iconName: 'Clock'
  },
  {
    title: 'Carro Reserva até 30 Dias',
    description: 'Veículo substituto para você não parar sua rotina de trabalho ou família em caso de sinistro.',
    iconName: 'Car'
  },
  {
    title: 'Registrada na SUSEP (01546)',
    description: 'Regulamentação e garantia formal pelo órgão regulador oficial de seguros do Brasil.',
    iconName: 'FileCheck'
  },
  {
    title: 'Selo RA1000 no ReclameAQUI',
    description: 'Máxima reputação em atendimento rápido e satisfação comprovada dos segurados.',
    iconName: 'Award'
  },
  {
    title: 'Parcelamento Facilitado',
    description: 'Sem burocracia, contratação 100% digital e coberturas flexíveis para carros e motos.',
    iconName: 'CreditCard'
  }
];

export const LICENSEE_PERKS: LicenseePerk[] = [
  {
    title: 'Mercado Bilionário em Expansão',
    description: 'O setor de energia limpa e conectividade é um dos que mais cresce e gera riqueza no Brasil.',
    iconName: 'TrendingUp'
  },
  {
    title: 'Modelo de Negócio Comprovado',
    description: 'Estrutura validada com milhares de clientes gerando faturamento todos os meses.',
    iconName: 'CheckCircle2'
  },
  {
    title: 'Alta Rentabilidade & Ganhos Recorrentes',
    description: 'Receba comissões mensais contínuas por cada conta de energia e plano ativo na sua carteira.',
    iconName: 'DollarSign'
  },
  {
    title: 'Treinamento & Mentoria com Carlos Lenz',
    description: 'Suporte passo a passo, materiais de alta conversão e acompanhamento direto no WhatsApp.',
    iconName: 'Users'
  }
];

export const LIVE_SALES_NOTIFICATIONS = [
  { text: "⚡ Marcos R. de Campo Grande/MS garantiu 20% OFF na conta de luz", time: "há 3 minutos" },
  { text: "📱 Camila S. ativou o Plano Giga 20GB da iGreen Telecom", time: "há 7 minutos" },
  { text: "🚗 Ricardo M. cotou Seguro Veicular BP Sem Burocracia", time: "há 12 minutos" },
  { text: "💼 Restaurante Sabor fechou economia de R$ 9.600/ano", time: "há 18 minutos" },
  { text: "🚀 Novo Licenciado iGreen ingressou na equipe do Carlos", time: "há 25 minutos" }
];

export const CATEGORIES_DATA: Record<string, CategoryInfo> = {
  residencia: {
    id: 'residencia',
    title: 'Residência',
    tag: 'Casas & Apartamentos',
    discountRate: 0.15,
    maxDiscountLabel: 'Até 15%',
    description: 'Perfeito para casas, sobrados, apartamentos e sítios com conta de luz acima de R$ 150.',
    recommendedFor: ['Apartamentos próprios ou alugados', 'Casas residenciais e condomínios', 'Chácaras e sítios familiares'],
    averageBillExample: 450
  },
  comercio: {
    id: 'comercio',
    title: 'Comércio & Serviços',
    tag: 'Pequenos & Médios Negócios',
    discountRate: 0.20,
    maxDiscountLabel: 'Até 20%',
    description: 'Reduza o custo operacional do seu comércio, restaurante, padaria, academia ou clínica.',
    recommendedFor: ['Padarias, mercados e açougues', 'Restaurantes, bares e lanchonetes', 'Academias, clínicas e escritórios'],
    averageBillExample: 2500
  },
  empresa: {
    id: 'empresa',
    title: 'Empresas & Indústrias',
    tag: 'Alta Demanda & Agro',
    discountRate: 0.30,
    maxDiscountLabel: 'Até 30%',
    description: 'Máxima eficiência e redução expressiva de despesas para indústrias, galpões e produtores rurais.',
    recommendedFor: ['Indústrias e fábricas', 'Centros logísticos e galpões', 'Produtores rurais e cooperativas'],
    averageBillExample: 12000
  }
};

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: 'sem-obras',
    title: 'Sem Instalação / Sem Obras',
    description: 'Você não precisa furar telhado, comprar placas solares nem gastar com mão de obra cara. Zero intervenções no seu imóvel.',
    iconName: 'Wrench',
    highlight: 'Risco Zero'
  },
  {
    id: 'digital',
    title: 'Processo 100% Digital',
    description: 'Faça tudo pelo celular em menos de 5 minutos, sem papelada, sem filas de cartório e sem ligações burocráticas.',
    iconName: 'Smartphone',
    highlight: 'Rápido & Prático'
  },
  {
    id: 'economia-garantida',
    title: 'Economia Garantida Todo Mês',
    description: 'O desconto vem discriminado e garantido na sua conta de luz todos os meses, gerando economia recorrente e previsível.',
    iconName: 'BadgePercent',
    highlight: 'Mais Dinheiro no Bolso'
  },
  {
    id: 'lei-14300',
    title: '100% Legal (Lei 14.300 / ANEEL)',
    description: 'Operação totalmente regulamentada pelo Marco Legal da Geração Distribuída e resoluções normativas da ANEEL.',
    iconName: 'ShieldCheck',
    highlight: 'Total Segurança Jurídica'
  },
  {
    id: 'energia-limpa',
    title: 'Energia Limpa & Sustentável',
    description: 'A energia é gerada em usinas solares parceiras de altíssima eficiência, reduzindo o impacto ambiental e emissão de carbono.',
    iconName: 'Leaf',
    highlight: '100% Renovável'
  },
  {
    id: 'gratuito-sem-fidelidade',
    title: 'Cadastro Gratuito & Sem Fidelidade',
    description: 'Adesão sem custo de inscrição, sem mensalidades escondidas e sem amarras. Você economiza de forma livre e transparente.',
    iconName: 'Sparkles',
    highlight: 'Liberdade Total'
  }
];

export const STEPS_DATA: StepItem[] = [
  {
    number: '01',
    badge: '1º Passo',
    title: 'Envie sua Conta de Luz',
    description: 'Tire uma foto ou envie o PDF da sua fatura de energia recente no WhatsApp do Carlos Lenz.'
  },
  {
    number: '02',
    badge: '2º Passo',
    title: 'Cálculo Personalizado',
    description: 'O Carlos analisa o seu consumo e apresenta a simulação exata do quanto você vai economizar mensal e anualmente.'
  },
  {
    number: '03',
    badge: '3º Passo',
    title: 'Ativação 100% Digital',
    description: 'Você valida seus dados pelo próprio celular em 3 minutos, de forma gratuita, segura e sem custo de adesão.'
  },
  {
    number: '04',
    badge: '4º Passo',
    title: 'Desconto Ativo na Conta',
    description: 'Pronto! A energia solar é injetada na rede e os créditos de desconto são aplicados diretamente na sua fatura.'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    question: "Preciso fazer alguma obra ou instalar placas solares no meu imóvel?",
    answer: "Não! Absolutamente nenhuma obra ou instalação é necessária. A energia limpa é produzida nas fazendas solares da iGreen Energy e injetada na rede da sua concessionária local (como Energisa, Enel, Cemig, CPFL, etc.), gerando créditos automáticos de desconto na sua conta."
  },
  {
    question: "Existe alguma taxa de adesão ou custo escondido?",
    answer: "Não! O cadastro é 100% gratuito. Você não paga taxa de entrada, não paga mensalidade e não paga taxa de cancelamento. Você apenas paga a sua energia normal com o desconto aplicado."
  },
  {
    question: "Como funcionam os planos de celular da iGreen Telecom?",
    answer: "A iGreen Telecom oferece planos 5G com cobertura nacional, ligações e WhatsApp ilimitados, bônus de portabilidade de +5GB e o grande diferencial: a internet que você não usar acumula para o mês seguinte! A contratação é simples, rápida e você recebe o chip ou eSIM digital pelo WhatsApp com o Carlos."
  },
  {
    question: "O seguro veicular iGreen + BP Seguradora é confiável?",
    answer: "Totalmente! A BP Seguradora é devidamente registrada na SUSEP sob o código 01546 e possui a mais alta reputação RA1000 no ReclameAQUI. Oferece proteção contra roubo, furto, assistência 24h em todo o Brasil e carro reserva de até 30 dias com contratação rápida e sem burocracia."
  },
  {
    question: "O que é a oportunidade de se tornar um Licenciado iGreen?",
    answer: "É a chance de empreender em um mercado bilionário com energia limpa, telecom e seguros. Você constrói uma carteira de clientes e recebe comissões mensais recorrentes sobre o consumo deles, com todo o treinamento e mentoria direta do Carlos Lenz."
  },
  {
    question: "Isso é legal e regulamentado?",
    answer: "Sim, 100% legal! O modelo de Geração Distribuída e créditos de energia é regulamentado pela Lei Federal nº 14.300/2022 e pelas resoluções normativas da ANEEL (Agência Nacional de Energia Elétrica)."
  },
  {
    question: "Quem mora de aluguel ou em apartamento também pode aderir?",
    answer: "Sim! Como não há necessidade de instalação de painéis no telhado, moradores de apartamentos, casas alugadas, salas comerciais e comércios locados podem usufruir do desconto normalmente."
  },
  {
    question: "Como o Carlos Lenz me ajuda nesse processo?",
    answer: "O Carlos Lenz é Licenciado Oficial da iGreen Energy. Ele cuida pessoalmente de todo o atendimento, realiza a simulação do seu desconto, tira todas as suas dúvidas e acompanha a ativação do seu benefício do início ao fim com atendimento direto pelo WhatsApp (67) 99823-1011."
  }
];
