import { AgendaEvent } from '../types/editorial';

/**
 * Agenda editorial editável para próximos painéis do UltraTalks e eventos do setor.
 *
 * // TODO: atualizar este arquivo com as datas, locais e links de inscrição oficiais
 * // confirmados pela equipe UltraTalks.
 */
export const AGENDA_EVENTS: AgendaEvent[] = [
  {
    id: 'evt-painel-011',
    title: 'Painel UltraTalks #011 — Regulação e Contas de Pagamento',
    dateLabel: 'A confirmar · 1º trim. 2027',
    format: 'Estúdio ao vivo',
    location: 'São Paulo, SP',
    category: 'Painel UltraTalks',
  },
  {
    id: 'evt-morning-talks',
    title: 'Morning Talks — Perspectivas do Pix e Crédito no Varejo',
    dateLabel: 'A confirmar · 1º trim. 2027',
    format: 'Transmissão online',
    location: 'LinkedIn / YouTube',
    category: 'Série Diária',
  },
  {
    id: 'evt-encontro-colunistas',
    title: 'Encontro Executivo de Colunistas e Parceiros UltraTalks',
    dateLabel: 'A confirmar · 2º trim. 2027',
    format: 'Presencial',
    location: 'São Paulo, SP',
    category: 'Networking',
  },
  {
    id: 'evt-forum-setor',
    title: 'Fórum Setorial de Meios de Pagamento e Open Finance',
    dateLabel: 'A confirmar · 2027',
    format: 'Evento do setor',
    location: 'São Paulo, SP',
    category: 'Ecossistema',
  },
];
