import { getImageUrl } from '../config/media';
import { Post, PostCategory } from '../types/editorial';

export const POST_CATEGORIES: PostCategory[] = [
  'Pix',
  'Cartões',
  'Regulamentação',
  'Open Finance',
  'Cripto',
  'Negócios',
  'Tecnologia',
  'Meios de Pagamento',
];

/**
 * Acervo inicial com 16 publicações reais da UltraTalks (7 artigos autorais + 9 clippings).
 *
 * // TODO: substituir ou concatenar este array com o JSON completo dos 796 artigos
 * // do acervo histórico da UltraTalks (ex.: import archivePosts from './ultratalksArchive.json').
 * // A interface de /artigos já está preparada para paginação (12 itens/página),
 * // filtros combinados e busca instantânea em grandes volumes.
 */
export const ULTRATALKS_POSTS: Post[] = [
  // ===================== CLIPPINGS RECENTES (ordenados por data desc) =====================
  {
    id: 'clip-2025-11-06',
    slug: 'clipping-06-de-novembro-de-2025',
    title: 'Clipping | 06 de novembro de 2025',
    date: '2025-11-06',
    type: 'clipping',
    category: 'Regulamentação',
    excerpt:
      'Regulamentação mais rígida do Banco Central contra contas "bolsão" de fintechs entra no radar do mercado para 1º de dezembro de 2025.',
    content: [
      'A edição de 06 de novembro de 2025 do Clipping UltraTalks destaca o endurecimento das regras do Banco Central voltadas às chamadas contas "bolsão" operadas por fintechs e estruturas de pagamento, com vigência prevista para 1º de dezembro de 2025.',
      'Na prática, a medida busca reforçar a rastreabilidade dos recursos, ampliar a transparência sobre a titularidade efetiva das transações e reduzir riscos de uso indevido da infraestrutura financeira para ocultação de origem.',
      'Instituições que atuam como provedoras de Banking as a Service (BaaS), subcredenciadoras e intermediadores passam a revisar contratos, políticas de KYC/KYB e controles de conciliação para se adequar integralmente ao novo padrão regulatório.',
      'A curadoria semanal reforça que o equilíbrio entre inovação competitiva e integridade do sistema continua sendo uma das principais frentes estratégicas da agenda regulatória brasileira para o ecossistema de pagamentos.',
    ],
    coverImage: getImageUrl('foto-cli.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    featured: true,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'clip-2025-10-01',
    slug: 'clipping-01-outubro-2025',
    title: 'Clipping 01/outubro/2025',
    date: '2025-10-01',
    type: 'clipping',
    category: 'Cartões',
    excerpt:
      'Nubank lança cartão de crédito para adolescentes de 16 e 17 anos com limite definido pelos responsáveis.',
    content: [
      'O destaque do Clipping de 01 de outubro de 2025 é o avanço do Nubank no segmento de educação financeira e público jovem, com o lançamento de um cartão de crédito direcionado a adolescentes de 16 e 17 anos com limite definido e acompanhado pelos responsáveis.',
      'O movimento reflete uma disputa crescente pela construção antecipada de relacionamento bancário e principalidade, ampliando a oferta de produtos com camadas de controle parental, alertas em tempo real e limites ajustáveis diretamente no aplicativo.',
      'Para emissores e bancos digitais, o desafio nessa faixa etária combina experiência fluida de uso, governança de risco adequada e responsabilidade na formação do hábito de crédito desde cedo.',
    ],
    coverImage: getImageUrl('Foto-clipping-01.10.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'clip-2025-09-24',
    slug: 'clipping-24-setembro-2025',
    title: 'Clipping 24/setembro/2025',
    date: '2025-09-24',
    type: 'clipping',
    category: 'Negócios',
    excerpt:
      'Disney e Bradesco anunciam parceria inédita envolvendo cartão de crédito e plataforma de viagens.',
    content: [
      'Na edição de 24 de setembro de 2025, o mercado acompanhou o anúncio da parceria inédita entre Disney e Bradesco, combinando a emissão de cartão de crédito co-branded com uma plataforma integrada de viagens.',
      'Parcerias entre grandes bancos e marcas globais de entretenimento e turismo reforçam a busca por propostas de valor que vão além do cashback tradicional, ancorando fidelização em experiências exclusivas, financiamento direcionado e benefícios de jornada completa.',
      'No contexto brasileiro de competição acirrada entre emissores, programas co-branded continuam desempenhando papel relevante na atração e retenção de clientes de alto engajamento.',
    ],
    coverImage: getImageUrl('foto-clipping-24.09.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'clip-2025-09-17',
    slug: 'clipping-17-setembro-2025',
    title: 'Clipping 17/setembro/2025',
    date: '2025-09-17',
    type: 'clipping',
    category: 'Meios de Pagamento',
    excerpt:
      'A saturação dos meios de pagamento surge como ponto de virada para a próxima onda de inovação na América Latina.',
    content: [
      'O Clipping de 17 de setembro de 2025 reúne análises sobre o estágio de maturidade e saturação dos meios de pagamento tradicionais na América Latina, apontado por lideranças do setor como um ponto de virada para uma nova onda de inovação.',
      'Com a comoditização da captura e a compressão contínua de margens, a diferenciação desloca-se para serviços de valor agregado: crédito integrado, gestão de fluxo de caixa, conciliação automatizada, prevenção inteligente a fraudes e experiências invisíveis no checkout.',
      'Para os participantes do ecossistema, a eficiência operacional deixa de ser suficiente isoladamente e passa a exigir propostas integradas que resolvam dores reais do lojista e do consumidor final.',
    ],
    coverImage: getImageUrl('Clipping-17.09.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'clip-2025-09-10',
    slug: 'clipping-10-setembro-2025',
    title: 'Clipping 10/setembro/2025',
    date: '2025-09-10',
    type: 'clipping',
    category: 'Pix',
    excerpt:
      'Pix Parcelado muda a dinâmica de pagamentos no varejo e impõe novos desafios à gestão financeira das empresas.',
    content: [
      'Nesta edição de 10 de setembro de 2025, o foco recai sobre os impactos práticos do Pix Parcelado na dinâmica comercial e na gestão de caixa das empresas brasileiras.',
      'Enquanto consumidores ganham mais uma alternativa de parcelamento além do cartão de crédito, varejistas e tesourarias precisam reavaliar custos de antecipação, risco de inadimplência, conciliação de recebíveis e regras de precificação por meio de pagamento.',
      'A convivência entre Pix à vista, Pix Parcelado e cartão parcelado tende a redesenhar o mix de checkout no varejo físico e digital, exigindo acompanhamento contínuo de indicadores de conversão e margem.',
    ],
    coverImage: getImageUrl('Foto-site-tiiside.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'clip-2025-08-27',
    slug: 'clipping-27-agosto-2025',
    title: 'Clipping 27/agosto/2025',
    date: '2025-08-27',
    type: 'clipping',
    category: 'Pix',
    excerpt:
      'Empresas dos Estados Unidos acusam o Pix de criar concorrência desleal no mercado brasileiro de pagamentos.',
    content: [
      'O Clipping de 27 de agosto de 2025 repercute o debate internacional gerado após empresas dos Estados Unidos questionarem o modelo público de infraestrutura do Pix, alegando criação de concorrência desleal frente a redes privadas.',
      'A discussão colocou em evidência o modelo regulatório e tecnológico desenvolvido pelo Banco Central do Brasil, frequentemente citado internacionalmente pela rapidez de adoção, interoperabilidade e redução de fricções para cidadãos e empresas.',
      'O episódio reforça a relevância geopolítica e econômica das infraestruturas soberanas de pagamento instantâneo e seus efeitos sobre bandeiras, big techs e operadores globais.',
    ],
    coverImage: getImageUrl('capa-2025-08-27.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },

  // ===================== ARTIGO EM DESTAQUE (2025-08-13) =====================
  {
    id: 'art-2025-08-13',
    slug: 'visa-mastercard-elo-papel-das-bandeiras-ecossistema-cartoes',
    title:
      'Visa, Mastercard, Elo... Qual é o papel das bandeiras no ecossistema de cartões?',
    date: '2025-08-13',
    type: 'artigo',
    category: 'Cartões',
    excerpt:
      'Entenda como atuam as bandeiras no sistema de pagamentos, o que as diferencia dos emissores e como operam na definição de regras, taxas e benefícios.',
    content: [
      'No cotidiano de quem paga ou recebe com cartão, é comum confundir a marca estampada no plástico com o banco responsável pela fatura ou com a empresa da maquininha. No entanto, as bandeiras — como Visa, Mastercard, Elo e American Express — ocupam uma função estruturante específica dentro dos arranjos de pagamento.',
      'Em vez de emitirem diretamente o cartão para o consumidor final ou concederem crédito (papel que cabe aos emissores na maioria dos modelos abertos de quatro pontas), as bandeiras organizam as regras do arranjo. São elas que estabelecem os padrões técnicos de segurança, a interoperabilidade entre milhares de instituições e o fluxo de autorização, compensação e liquidação das transações.',
      'Outro papel central das bandeiras está na definição da tarifa de intercâmbio (interchange), que remunera o emissor pelo risco e pelos custos operacionais, além da estruturação das plataformas de benefícios associadas às variantes dos cartões — como seguros de viagem, assistência residencial, salas VIP e proteção de compra.',
      'A distinção também fica clara ao observar os modelos de três pontas versus quatro pontas, bem como a evolução recente dos arranjos fechados e de soluções próprias de tokenização e prevenção a fraudes. Compreender onde começa e onde termina a responsabilidade de cada elo — bandeira, emissor, credenciador e lojista — é essencial para analisar margens, regulação e competitividade no setor de cartões.',
    ],
    coverImage: getImageUrl('PrincipaisBandeiras.webp'),
    author: 'Luiz Carlos Pereira',
    authorRole: 'Sócio UltraTalks',
    readingTimeMin: 6,
    featured: true,
  },
  {
    id: 'clip-2025-07-23',
    slug: 'clipping-23-julho-2025',
    title: 'Clipping 23/julho/2025',
    date: '2025-07-23',
    type: 'clipping',
    category: 'Negócios',
    excerpt:
      'Totvs confirma aquisição da Linx junto à Stone em operação avaliada em R$ 3,05 bilhões.',
    content: [
      'Um dos movimentos de M&A mais acompanhados do ano ganhou destaque no Clipping de 23 de julho de 2025: a compra da Linx pela Totvs junto à Stone em uma negociação de R$ 3,05 bilhões.',
      'A transação marca uma reconfiguração relevante na convergência entre software de gestão (ERP/PDV) e serviços financeiros no varejo brasileiro, sinalizando o foco estratégico das companhias em suas competências centrais e alocação disciplinada de capital.',
      'Para o ecossistema de pagamentos, o negócio reafirma o valor estratégico da distribuição junto aos estabelecimentos comerciais e o desafio contínuo de extrair sinergias concretas entre tecnologia de gestão e serviços de captura e crédito.',
    ],
    coverImage: getImageUrl('Clipping-23.07.2025.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'clip-2025-07-16',
    slug: 'clipping-16-julho-2025',
    title: 'Clipping 16/julho/2025',
    date: '2025-07-16',
    type: 'clipping',
    category: 'Open Finance',
    excerpt:
      'Pesquisa aponta que dois terços dos bancos avaliam que o Open Finance ainda não se pagou.',
    content: [
      'O Clipping de 16 de julho de 2025 destaca levantamento segundo o qual dois terços dos bancos consideram que o investimento realizado até aqui no Open Finance ainda não gerou retorno financeiro proporcional.',
      'Embora o ecossistema brasileiro acumule avanços expressivos em volume de consentimentos, padronização técnica e iniciação de pagamentos, muitas instituições ainda buscam transformar o compartilhamento de dados em receitas sustentáveis, redução mensurável de inadimplência ou ganho real de principalidade.',
      'O debate coloca na mesa a necessidade de acelerar casos de uso de alto valor agregado — como crédito mais assertivo, portabilidade simplificada e jornadas automatizadas de tesouraria — para consolidar a sustentabilidade econômica do modelo.',
    ],
    coverImage: getImageUrl('Open-finance.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'art-2025-07-08',
    slug: 'aumento-da-csll-ips-scds-seps-scfis-capitalizacao',
    title:
      'Aumento da CSLL aplicável às IPs, SCDs, SEPs, SCFIs e empresas de capitalização',
    date: '2025-07-08',
    type: 'artigo',
    category: 'Regulamentação',
    excerpt:
      'Análise dos reflexos tributários da Medida Provisória nº 1.303/2025 e a majoração da CSLL para instituições de pagamento e fintechs de crédito.',
    content: [
      'A edição da Medida Provisória nº 1.303/2025 trouxe ao centro do debate jurídico e estratégico do setor financeiro a majoração da Contribuição Social sobre o Lucro Líquido (CSLL) incidente sobre instituições de pagamento (IPs), sociedades de crédito direto (SCDs), sociedades de empréstimo entre pessoas (SEPs), sociedades de crédito, financiamento e investimento (SCFIs) e empresas de capitalização.',
      'Do ponto de vista econômico, a elevação da carga tributária altera diretamente projeções de rentabilidade, planos de expansão e a precificação de produtos de crédito e serviços de pagamento, sobretudo em operações de menor porte que ainda consolidam escala.',
      'Sob a ótica jurídica, a medida suscita discussões relevantes sobre isonomia tributária, segurança jurídica, anterioridade nonagesimal e os efeitos concorrenciais da equiparação de alíquotas entre players com estruturas de funding e portes distintos.',
      'Para conselhos de administração, áreas financeiras e times jurídicos, o momento exige revisão imediata de cenários orçamentários, acompanhamento da tramitação legislativa da medida provisória e avaliação estruturada de impactos regulatórios e tributários.',
    ],
    coverImage: getImageUrl('CaP-Fialdini-003-base.jpg'),
    author: 'Fialdini Advogados',
    authorRole: 'Colunista UltraTalks',
    readingTimeMin: 7,
    featured: true,
  },
  {
    id: 'art-2025-06-24',
    slug: 'tap-on-phone-futuro-dos-pagamentos-palma-da-mao',
    title: 'Tap on Phone: O futuro dos pagamentos está na palma da mão',
    date: '2025-06-24',
    type: 'artigo',
    category: 'Tecnologia',
    excerpt:
      'Como a tecnologia Tap on Phone converte smartphones em terminais de pagamento por aproximação sem necessidade de hardware dedicado.',
    content: [
      'A evolução dos pagamentos presenciais vive uma transformação silenciosa com o avanço do Tap on Phone (ou SoftPOS), tecnologia que permite que smartphones equipados com NFC aceitem pagamentos por aproximação diretamente na tela do dispositivo, dispensando a compra ou o aluguel de uma maquininha dedicada.',
      'Para microempreendedores, profissionais autônomos, equipes de entrega e grandes varejistas que desejam eliminar filas com checkout móvel, a redução de barreira de entrada e de custo logístico é imediata. Em vez de manter estoques de terminais físicos, a ativação passa a ocorrer via aplicativo, de forma escalável e integrada ao sistema de vendas.',
      'Do lado da segurança, a solução apoia-se em padrões internacionais rigorosos de certificação, criptografia ponta a ponta e processamento seguro do PIN diretamente em ambiente protegido, preservando a confiabilidade esperada por portadores, emissores e bandeiras.',
      'À medida que a penetração de cartões e carteiras digitais com NFC cresce no Brasil, o Tap on Phone consolida-se como peça-chave para ampliar a aceitação eletrônica em nichos antes subatendidos.',
    ],
    coverImage: getImageUrl(
      'feche-as-maos-segurando-um-dispositivo-com-o-aplicativo-de-compras-scaled.webp'
    ),
    author: 'Boanerges Ramos Freire',
    authorRole: 'Colunista UltraTalks',
    readingTimeMin: 5,
    featured: true,
  },
  {
    id: 'clip-2025-06-17',
    slug: 'clipping-17-junho-2025',
    title: 'Clipping 17/junho/2025',
    date: '2025-06-17',
    type: 'clipping',
    category: 'Cripto',
    excerpt:
      'Binance integra Pix e habilita pagamentos instantâneos utilizando saldo em criptomoedas no Brasil.',
    content: [
      'Na edição de 17 de junho de 2025, o Clipping destaca a integração do Pix pela Binance, permitindo que usuários realizem pagamentos instantâneos a partir de ativos digitais convertidos no momento da transação.',
      'A iniciativa ilustra a crescente aproximação entre o ecossistema de criptoativos e os trilhos regulados de pagamento instantâneo no Brasil, reduzindo o atrito entre saldo em blockchain e consumo cotidiano em reais.',
      'Ao mesmo tempo, a integração reforça a importância de controles robustos de compliance, prevenção à lavagem de dinheiro e aderência às diretrizes regulatórias em evolução para prestadoras de serviços de ativos virtuais.',
    ],
    coverImage: getImageUrl('Sem-titulo-2.webp'),
    author: 'Redação UltraTalks',
    authorRole: 'Curadoria Editorial',
    readingTimeMin: 3,
    sourceNote: 'Curadoria semanal ClippInsiders / UltraTalks',
  },
  {
    id: 'art-2025-06-06',
    slug: 'estorno-por-fraude-quem-deve-arcar-decisao-stj-chargebacks-ecommerce',
    title:
      'Estorno por fraude: quem deve arcar com o prejuízo? O que o STJ decidiu sobre chargebacks no e-commerce',
    date: '2025-06-06',
    type: 'artigo',
    category: 'Regulamentação',
    excerpt:
      'Discussão jurídica sobre a responsabilidade por fraudes com cartão e chargeback entre lojistas e demais participantes da cadeia de pagamentos.',
    content: [
      'O crescimento contínuo do comércio eletrônico ampliou também a complexidade das disputas envolvendo estornos por fraude (chargebacks). Quando uma compra não reconhecida é contestada pelo portador do cartão, surge uma questão central para todo o ecossistema: quem deve suportar o prejuízo financeiro?',
      'A discussão ganha contornos especialmente sensíveis no ambiente digital sem presença física do cartão, no qual lojistas, subcredenciadoras, credenciadoras, bandeiras e emissores operam sob regras contratuais específicas de alocação de risco e camadas de autenticação.',
      'A análise das decisões do Superior Tribunal de Justiça (STJ) sobre o tema ilumina critérios relevantes sobre dever de diligência, transparência contratual, uso de ferramentas de prevenção à fraude e comprovação da legitimidade da entrega ou prestação do serviço.',
      'Para gestores de risco e varejistas online, reduzir a exposição ao chargeback depende tanto da governança tecnológica — autenticação forte, tokenização e análise comportamental — quanto de contratos claros e documentação robusta das operações.',
    ],
    coverImage: getImageUrl('capa-2025-06-06.webp'),
    author: 'Mareska Tiveron',
    authorRole: 'Colunista UltraTalks',
    readingTimeMin: 6,
    featured: true,
  },
  {
    id: 'art-2025-06-03',
    slug: 'revolucao-da-inteligencia-artificial-financas-brasileiras',
    title:
      'A Revolução da Inteligência Artificial (IA) nas Finanças Brasileiras: O Futuro Chegou e Está no Seu Bolso',
    date: '2025-06-03',
    type: 'artigo',
    category: 'Tecnologia',
    excerpt:
      'Os impactos práticos da inteligência artificial no setor financeiro brasileiro e na experiência diária de quem paga, recebe e toma decisões de crédito.',
    content: [
      'A inteligência artificial deixou de ser uma promessa restrita a laboratórios de inovação para se tornar parte integrante da operação diária de bancos, fintechs e empresas de meios de pagamento no Brasil.',
      'Na prevenção a fraudes, modelos preditivos avaliam centenas de variáveis em milissegundos para diferenciar transações legítimas de tentativas suspeitas, reduzindo falsos positivos e elevando as taxas de aprovação no checkout.',
      'No atendimento e no relacionamento financeiro, interfaces conversacionais e análises personalizadas aproximam o consumidor de uma gestão mais clara do próprio orçamento, enquanto áreas internas ganham produtividade em conciliação, compliance, análise de documentos e desenvolvimento de produtos.',
      'O desafio agora está menos na adoção experimental e mais na governança responsável: qualidade e privacidade de dados, explicabilidade dos modelos, gestão de riscos operacionais e supervisão humana em decisões sensíveis.',
    ],
    coverImage: getImageUrl(
      'plano-de-fundo-de-programacao-com-pessoa-trabalhando-com-codigos-no-computador.webp'
    ),
    author: 'Carol Stange',
    authorRole: 'Colunista UltraTalks',
    readingTimeMin: 5,
  },
  {
    id: 'art-2025-05-27',
    slug: 'fascinante-trajetoria-da-adquirencia-no-brasil',
    title: 'A fascinante trajetória da adquirência no Brasil',
    date: '2025-05-27',
    type: 'artigo',
    category: 'Meios de Pagamento',
    excerpt:
      'Da estrutura histórica de exclusividade à abertura do mercado e transformação acelerada: como evoluiu o setor de adquirência brasileiro.',
    content: [
      'A história da adquirência no Brasil oferece uma das janelas mais reveladoras sobre a transformação do sistema financeiro nacional nas últimas décadas. De um modelo marcado por exclusividade de captura entre grandes redes, o mercado passou por um processo consistente de abertura regulatória e intensificação competitiva.',
      'Com o fim da exclusividade e a chegada de novos entrantes, a disputa deixou de girar apenas em torno da disponibilidade de terminal no balcão e passou a envolver preço, prazo de liquidação, qualidade de atendimento, integração com software de gestão e capacidade de antecipação de recebíveis.',
      'A posterior introdução do registro de recebíveis, o avanço das subcredenciadoras e a ascensão do Pix aceleraram ainda mais a reconfiguração das margens e dos modelos de negócio do setor.',
      'Entender essa trajetória ajuda executivos, empreendedores e investidores a interpretar os movimentos atuais de consolidação, diversificação de receitas e verticalização de serviços financeiros.',
    ],
    coverImage: getImageUrl('7180160.jpg'),
    author: 'Linconl Rocha',
    authorRole: 'Sócio UltraTalks',
    readingTimeMin: 6,
  },
  {
    id: 'art-2025-05-26',
    slug: 'cenario-transacoes-pagamento-cross-border-relacoes-comerciais',
    title:
      'O Cenário das Transações de Pagamento Cross Border no Atual Estágio das Relações Comerciais Internacionais',
    date: '2025-05-26',
    type: 'artigo',
    category: 'Negócios',
    excerpt:
      'Os desafios operacionais, regulatórios e estratégicos para tornar pagamentos internacionais mais seguros e eficientes no comércio globalizado.',
    content: [
      'A expansão do comércio eletrônico internacional, dos serviços digitais em nuvem e da contratação remota de fornecedores transformou os pagamentos cross border em uma pauta estratégica para empresas de todos os portes.',
      'Diferentemente de uma transação doméstica, o pagamento entre fronteiras envolve múltiplas moedas, custos de câmbio, prazos de liquidação variados, exigências fiscais distintas e diferentes camadas de verificação contra fraudes e lavagem de dinheiro.',
      'A modernização do marco cambial brasileiro e a entrada de plataformas especializadas vêm ampliando a competitividade e a transparência de tarifas nesse segmento, ao mesmo tempo em que a interoperabilidade entre sistemas de pagamento instantâneo de diferentes países desponta como uma agenda de médio prazo.',
      'Para quem exporta ou importa bens e serviços, estruturar uma jornada cross border eficiente significa equilibrar conversão de vendas, previsibilidade cambial, segurança regulatória e experiência fluida para o pagador.',
    ],
    coverImage: getImageUrl(
      'pessoa-que-paga-com-seu-aplicativo-de-carteira-para-smartphone-scaled.jpg'
    ),
    author: 'Eduardo Avena Pires',
    authorRole: 'Sócio UltraTalks',
    readingTimeMin: 6,
  },
];
