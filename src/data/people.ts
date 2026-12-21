import { getImageUrl } from '../config/media';
import { Columnist, Partner, Sponsor } from '../types/editorial';

export const PARTNERS: Partner[] = [
  {
    id: 'daniel-nery',
    name: 'Daniel Nery',
    role: 'Cofundador & Sócio',
    // TODO: substituir por getImageUrl('daniel-nery.jpg') quando o cliente enviar
    avatar: undefined,
    initials: 'DN',
    todoImagePath: getImageUrl('daniel-nery.jpg'),
    bio: 'Engenheiro químico pela FAAP e pós-graduado em Engenharia da Qualidade na POLI/USP. Ex-gerente de novos negócios na Whirlpool; liderou a expansão do Hipercard no Unibanco. Montou a UltraLinks em 2012, fundou a subcredenciadora JoyPay em 2016 (vendida ao EBANX em 2019), retornou à UltraLinks como consultoria de fintechs para meios de pagamento e criou a divisão UltraTalks em 2021.',
  },
  {
    id: 'luiz-carlos-pereira',
    name: 'Luiz Carlos Pereira',
    role: 'Sócio',
    avatar: getImageUrl('luiz-carlos-pereira_avatar.png'),
    initials: 'LP',
    bio: 'Engenheiro Civil e Tecnólogo pós-graduado em Gestão Empresarial pela FGV. 35 anos de experiência em Direção Geral, Tecnologia, Operações, Planejamento Estratégico, Consultoria e Negócios Corporativos (Banco VR, Hipercard, Banco Carrefour, Bompreço/Ahold, Sapore), atuando em M&A, criação de empresas/produtos e Conselhos de Administração.',
  },
  {
    id: 'linconl-rocha',
    name: 'Linconl Rocha',
    role: 'Sócio',
    avatar: getImageUrl('linconl-rocha_avatar.jpg'),
    initials: 'LR',
    bio: 'Economista com mais de 20 anos de experiência em varejo e fintechs. Participou do turnaround do Banco Pan e do startup da Stone Pagamentos, com passagens por Itaú-Unibanco, Banco Digio e Grupo Transire Tectoy. Fundou a Rede Celer (vendida ao Grupo Casas Bahia/Via em 2021) e a Gorilas Ventures. Eleito Presidente da Pagos.org em 2022 e CEO dos Cartões Trigg em 2023.',
  },
  {
    id: 'felipe-diniz-maciel',
    name: 'Felipe Diniz Maciel',
    role: 'Sócio Investidor',
    // TODO: substituir por getImageUrl('felipe-diniz.jpg') quando o cliente enviar
    avatar: undefined,
    initials: 'FM',
    todoImagePath: getImageUrl('felipe-diniz.jpg'),
    bio: 'Administrador e Contador com mais de 10 anos de experiência em finanças e planejamento (Banco Itaú, JBS e WorldPay). Responsável financeiro pela UltraLinks e investidor da UltraTalks.',
  },
  {
    id: 'eduardo-avena-pires',
    name: 'Eduardo Avena Pires',
    role: 'Sócio',
    avatar: getImageUrl('eduardo-pires_avatar_3.jpeg'),
    initials: 'EP',
    bio: 'Especialista em Varejo pelo PROVAR/USP, com mais de 35 anos de experiência em Varejo, Banking e Payments (Carrefour, Fininvest, GE, Banco Itaú, EBANX). Desde 2009, CEO e owner da FAZ Consultoria (desenvolvimento de negócios, M&A e Gestão de Performance).',
  },
];

export const COLUMNISTS: Columnist[] = [
  {
    id: 'boanerges-ramos-freire',
    name: 'Boanerges Ramos Freire',
    role: 'Estratégia & Varejo Financeiro',
    avatar: getImageUrl('boanerges-ramos-freire_avatar.jpg'),
    initials: 'BF',
    bio: 'Especialista em crédito, meios de pagamento e inovação no varejo financeiro.',
  },
  {
    id: 'carol-stange',
    name: 'Carol Stange',
    role: 'Finanças & Tendências',
    avatar: getImageUrl('carol-stange_avatar.jpg'),
    initials: 'CS',
    bio: 'Educadora financeira e comunicadora focada no impacto da tecnologia no bolso do brasileiro.',
  },
  {
    id: 'josiane-caires',
    name: 'Josiane Caires',
    role: 'Regulação & Compliance',
    avatar: getImageUrl('josiane-caires_avatar_1.jpeg'),
    initials: 'JC',
    bio: 'Especialista em governança, riscos e estruturação regulatória no ecossistema de pagamentos.',
  },
  {
    id: 'mareska-tiveron',
    name: 'Mareska Tiveron',
    role: 'Direito & Fintechs',
    avatar: getImageUrl('mareska-tiveron_avatar.jpg'),
    initials: 'MT',
    bio: 'Advogada especializada em meios de pagamento, disputas digitais e regulação bancária.',
  },
  {
    id: 'pedro-ramunno',
    name: 'Pedro Ramunno',
    role: 'Direito Empresarial & Regulatório',
    avatar: getImageUrl('pedro-ramunno_avatar_1.jpg'),
    initials: 'PR',
    bio: 'Análises jurídicas sobre negócios financeiros, contratos e ecossistema de fintechs.',
  },
  {
    id: 'fialdini-advogados',
    name: 'Fialdini Advogados',
    role: 'Análise Jurídica & Tributária',
    avatar: getImageUrl('fialdini-advogados_avatar.jpeg'),
    initials: 'FA',
    bio: 'Escritório especializado em direito tributário, regulatório e contencioso para instituições financeiras e de pagamento.',
    isBrand: true,
  },
  {
    id: 'pagos',
    name: 'Pagos',
    role: 'Associação & Setor',
    avatar: getImageUrl('pagos_avatar_2.jpg'),
    initials: 'PG',
    bio: 'Conteúdo institucional e pautas estratégicas da comunidade de pagamentos no Brasil.',
    isBrand: true,
  },
  {
    id: 'luiz-carlos-pereira',
    name: 'Luiz Carlos Pereira',
    role: 'Sócio & Curador Editorial',
    avatar: getImageUrl('luiz-carlos-pereira_avatar.png'),
    initials: 'LP',
    bio: 'Sócio da UltraTalks com 35 anos de experiência em Direção Geral, Tecnologia, Operações e M&A.',
  },
  {
    id: 'linconl-rocha',
    name: 'Linconl Rocha',
    role: 'Sócio & Mercado de Pagamentos',
    avatar: getImageUrl('linconl-rocha_avatar.jpg'),
    initials: 'LR',
    bio: 'Sócio da UltraTalks com mais de 20 anos de atuação em varejo, adquirência e fintechs.',
  },
  {
    id: 'eduardo-avena-pires',
    name: 'Eduardo Avena Pires',
    role: 'Sócio & Cross Border',
    avatar: getImageUrl('eduardo-pires_avatar_3.jpeg'),
    initials: 'EP',
    bio: 'Sócio da UltraTalks e CEO da FAZ Consultoria, especialista em Varejo, Banking e Payments.',
  },
];

export const SPONSORS: Sponsor[] = [
  {
    id: 'pagos',
    name: 'PAGOS',
    logo: getImageUrl('pagos-logo-bar.png'),
    tagline: 'Ecossistema de Pagamentos',
  },
  {
    id: 'speedpay',
    name: 'Speedpay',
    logo: getImageUrl('speedpay-logo-bar.png'),
    tagline: 'Soluções de Pagamento',
  },
  {
    id: 'ultra-payments',
    name: 'Ultra Payments',
    logo: getImageUrl('up_logo.png'),
    tagline: 'Tecnologia & Infraestrutura',
  },
];

export const SOCIAL_LINKS = {
  email: 'contato@ultratalks.com.br',
  newsletter: 'https://www.linkedin.com/newsletters/clippinsiders/',
};
