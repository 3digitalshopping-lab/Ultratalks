import { getImageUrl } from '../config/media';
import { VideoPanel } from '../types/editorial';

/**
 * Painéis e episódios gravados em estúdio do videocast UltraTalks.
 *
 * // TODO: preencher `youtubeUrl` e `youtubeEmbedId` com os links reais do YouTube
 * // de cada episódio quando disponibilizados pelo cliente.
 */
export const ULTRATALKS_VIDEOS: VideoPanel[] = [
  {
    id: 'painel-009',
    number: 'Painel UltraTalks #009',
    title: 'Fidelização: Devolver ao cliente, ou cobrar menos?',
    subtitle: 'Estratégias de cashback, programas de pontos, precificação e valor percebido no relacionamento com o cliente.',
    description:
      'Um debate executivo sobre o dilema econômico e estratégico da fidelização no mercado brasileiro: investir em cashback e benefícios recorrentes ou simplificar a proposta cobrando menos na ponta.',
    coverImage: getImageUrl('Painel-UltraTalks-009-v1.png'),
    // TODO: inserir URL real do YouTube do Painel #009
    youtubeUrl: undefined,
    youtubeEmbedId: undefined,
    duration: 'Gravado em estúdio',
    guests: [
      {
        name: 'Carlos Formigari',
        role: 'Founder Data Learning, Board Fundo Patronos',
      },
      {
        name: 'Eduardo Gouveia',
        role: 'Chairman Mapfre, Board CI&T, Moura, Allya',
      },
    ],
    topics: ['Fidelização', 'Cashback', 'Estratégia'],
  },
  {
    id: 'painel-010',
    number: 'Painel UltraTalks #010',
    title: 'Cartões: A fintechização dos modelos tradicionais',
    subtitle: 'Como emissores incumbentes e novos entrantes estão redesenhando produtos, distribuição e experiência no setor de cartões.',
    description:
      'Uma conversa aprofundada sobre a convergência tecnológica e operacional entre os modelos tradicionais de emissão e gestão de cartões e a agilidade característica das fintechs.',
    coverImage: getImageUrl('Painel-UltraTalks-010-v2.png'),
    // TODO: inserir URL real do YouTube do Painel #010
    youtubeUrl: undefined,
    youtubeEmbedId: undefined,
    duration: 'Gravado em estúdio',
    guests: [
      {
        name: 'Mesa Executiva UltraTalks',
        role: 'Especialistas convidados do ecossistema de cartões',
      },
    ],
    topics: ['Cartões', 'Fintechização', 'Inovação'],
  },
];
