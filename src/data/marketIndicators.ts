import { CurrencyQuote, MarketIndex } from '../types/editorial';

/**
 * Dados de contingência facilmente editáveis caso alguma API pública externa
 * esteja indisponível ou bloqueada por CORS no navegador do usuário.
 *
 * Em produção no navegador, consultamos diretamente a API pública SGS do
 * Banco Central do Brasil (compatível com CORS) para câmbio PTAX (USD, EUR, GBP)
 * e índices macroeconômicos (IPCA, INPC, IGP-M, Selic, Poupança e CDI).
 *
 * // TODO: para atualizar automaticamente o IBOV em tempo real sem CORS/token,
 * // conecte um endpoint server-side (`/api/ibov`) ou informe o fechamento abaixo.
 */
export const FALLBACK_CURRENCIES: CurrencyQuote[] = [
  { code: 'USD', name: 'Dólar PTAX', bid: null, pctChange: null, source: 'fallback' },
  { code: 'EUR', name: 'Euro PTAX', bid: null, pctChange: null, source: 'fallback' },
  { code: 'GBP', name: 'Libra PTAX', bid: null, pctChange: null, source: 'fallback' },
];

export const FALLBACK_INDICES: MarketIndex[] = [
  { id: 'IPCA', label: 'IPCA', value: null, unit: '%', period: 'Mensal', source: 'fallback' },
  { id: 'INPC', label: 'INPC', value: null, unit: '%', period: 'Mensal', source: 'fallback' },
  { id: 'IGP-M', label: 'IGP-M', value: null, unit: '%', period: 'Mensal', source: 'fallback' },
  { id: 'SELIC', label: 'Selic', value: null, unit: '%', period: 'Meta a.a.', source: 'fallback' },
  { id: 'POUPANCA', label: 'Poupança', value: null, unit: '%', period: 'Mensal', source: 'fallback' },
  { id: 'CDI', label: 'CDI', value: null, unit: '%', period: 'a.a.', source: 'fallback' },
  // TODO: preencher `value` e `updatedAt` ou integrar rota server-side para IBOV
  { id: 'IBOV', label: 'IBOV', value: null, unit: 'pts', period: 'Configurável', source: 'fallback' },
];

const BCB_CURRENCY_SERIES: Array<{ code: CurrencyQuote['code']; sgsCode: number }> = [
  { code: 'USD', sgsCode: 1 },
  { code: 'EUR', sgsCode: 21619 },
  { code: 'GBP', sgsCode: 21623 },
];

/**
 * Códigos oficiais das séries do Banco Central do Brasil (API SGS):
 * - 433: IPCA (variação mensal %)
 * - 188: INPC (variação mensal %)
 * - 189: IGP-M (variação mensal %)
 * - 432: Taxa Selic Meta (% a.a.)
 * - 196: Poupança (rendimento mensal % — depósitos a partir de 04/05/2012)
 * - 4389: CDI acumulado anualizado (% a.a.)
 */
const BCB_INDEX_SERIES: Array<{ id: MarketIndex['id']; sgsCode: number; period: string }> = [
  { id: 'IPCA', sgsCode: 433, period: 'Mensal' },
  { id: 'INPC', sgsCode: 188, period: 'Mensal' },
  { id: 'IGP-M', sgsCode: 189, period: 'Mensal' },
  { id: 'SELIC', sgsCode: 432, period: 'Meta a.a.' },
  { id: 'POUPANCA', sgsCode: 196, period: 'Mensal' },
  { id: 'CDI', sgsCode: 4389, period: 'a.a.' },
];

interface BcbEntry {
  data?: string;
  valor?: string;
}

function parseNumber(raw?: string): number | null {
  if (!raw) return null;
  const normalized = raw.includes(',') ? raw.replace(/\./g, '').replace(',', '.') : raw;
  const num = Number.parseFloat(normalized);
  return Number.isFinite(num) ? num : null;
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 5000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchCurrencies(): Promise<CurrencyQuote[]> {
  const base = FALLBACK_CURRENCIES.map((c) => ({ ...c }));

  const tasks = BCB_CURRENCY_SERIES.map(async ({ code, sgsCode }) => {
    try {
      const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${sgsCode}/dados/ultimos/2?formato=json`;
      const payload = await fetchJsonWithTimeout<BcbEntry[]>(url);
      if (!Array.isArray(payload) || payload.length === 0) return null;
      const latest = payload[payload.length - 1];
      const prev = payload.length >= 2 ? payload[payload.length - 2] : undefined;
      const bid = parseNumber(latest?.valor);
      const prevVal = parseNumber(prev?.valor);
      if (bid === null) return null;
      const pctChange =
        prevVal !== null && prevVal > 0 ? ((bid - prevVal) / prevVal) * 100 : null;
      return {
        code,
        bid,
        pctChange,
        updatedAt: latest?.data,
        source: 'live' as const,
      };
    } catch {
      return null;
    }
  });

  const results = await Promise.all(tasks);
  for (const res of results) {
    if (!res) continue;
    const target = base.find((item) => item.code === res.code);
    if (target) {
      target.bid = res.bid;
      target.pctChange = res.pctChange;
      target.updatedAt = res.updatedAt;
      target.source = res.source;
    }
  }

  return base;
}

export async function fetchMarketIndices(): Promise<MarketIndex[]> {
  const base = FALLBACK_INDICES.map((idx) => ({ ...idx }));

  const tasks = BCB_INDEX_SERIES.map(async ({ id, sgsCode, period }) => {
    try {
      const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${sgsCode}/dados/ultimos/1?formato=json`;
      const payload = await fetchJsonWithTimeout<BcbEntry[]>(url);
      const latest = payload?.[0];
      const val = parseNumber(latest?.valor);
      if (val === null) return null;
      return {
        id,
        value: val,
        period,
        updatedAt: latest?.data,
        source: 'live' as const,
      };
    } catch {
      return null;
    }
  });

  const results = await Promise.all(tasks);
  for (const res of results) {
    if (!res) continue;
    const target = base.find((b) => b.id === res.id);
    if (target) {
      target.value = res.value;
      target.period = res.period;
      target.updatedAt = res.updatedAt;
      target.source = res.source;
    }
  }

  return base;
}
