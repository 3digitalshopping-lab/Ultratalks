import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  FALLBACK_CURRENCIES,
  FALLBACK_INDICES,
  fetchCurrencies,
  fetchMarketIndices,
} from '../data/marketIndicators';
import { CurrencyQuote, MarketIndex } from '../types/editorial';
import { formatBRL, formatIndexValue, formatVariation } from '../utils/editorial';

export function MarketIndicatorsBar() {
  const [currencies, setCurrencies] = useState<CurrencyQuote[]>(FALLBACK_CURRENCIES);
  const [indices, setIndices] = useState<MarketIndex[]>(FALLBACK_INDICES);
  const [loading, setLoading] = useState(true);
  const [lastChecked, setLastChecked] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const [nextCurrencies, nextIndices] = await Promise.all([
      fetchCurrencies(),
      fetchMarketIndices(),
    ]);
    setCurrencies(nextCurrencies);
    setIndices(nextIndices);
    const now = new Date();
    setLastChecked(
      now.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    );
    setLoading(false);
  };

  useEffect(() => {
    void loadData();
  }, []);

  const hasLiveCurrency = currencies.some((c) => c.source === 'live');
  const hasLiveIndex = indices.some((i) => i.source === 'live');
  const allOffline = !loading && !hasLiveCurrency && !hasLiveIndex;

  return (
    <section
      aria-label="Painel de moedas e índices de mercado"
      className="bg-[#F4F8F9] border-y border-[#E2E8F0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2
              className="text-lg font-semibold text-[#083D47]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Moedas e Índices de Mercado
            </h2>
            <p className="text-xs text-[#475569] mt-0.5">
              {loading
                ? 'Consultando séries oficiais do Banco Central do Brasil (SGS/PTAX)...'
                : allOffline
                  ? 'Fontes externas indisponíveis no momento. Exibindo estrutura de contingência editável.'
                  : `Última consulta: ${lastChecked} · Fonte: Banco Central do Brasil (SGS/PTAX)`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 text-xs font-medium text-[#083D47] bg-white border border-[#E2E8F0] rounded-md hover:border-[#1EB5B8] transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Atualizar</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bloco 1: Moedas */}
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-lg p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#083D47] pb-3 mb-3 border-b border-[#E2E8F0]">
              Moedas (R$)
            </div>
            <div className="grid grid-cols-3 gap-4">
              {currencies.map((quote) => {
                const variation = formatVariation(quote.pctChange);
                const isPos = (quote.pctChange ?? 0) > 0;
                const isNeg = (quote.pctChange ?? 0) < 0;
                return (
                  <div key={quote.code} className="min-w-0">
                    <div className="text-xs font-medium text-[#475569]">{quote.code}</div>
                    <div
                      className="text-base sm:text-lg font-semibold text-[#0F172A] tabular-nums mt-0.5 truncate"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {loading ? '...' : formatBRL(quote.bid)}
                    </div>
                    <div
                      className={`text-[11px] tabular-nums mt-0.5 ${
                        isPos
                          ? 'text-[#0F766E]'
                          : isNeg
                            ? 'text-[#B91C1C]'
                            : 'text-[#64748B]'
                      }`}
                    >
                      {variation ?? (quote.source === 'fallback' && !loading ? 'Indisp.' : '—')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bloco 2: Índices de Mercado */}
          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-lg p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#083D47] pb-3 mb-3 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
              <span>Índices de Mercado</span>
              <span className="text-[11px] font-normal normal-case tracking-normal text-[#475569]">
                Referência macroeconômica
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-y-4 gap-x-3">
              {indices.map((index) => (
                <div key={index.id} className="min-w-0">
                  <div className="text-xs font-medium text-[#475569]">{index.label}</div>
                  <div
                    className="text-sm sm:text-[15px] font-semibold text-[#0F172A] tabular-nums mt-0.5"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {loading ? '...' : formatIndexValue(index.value, index.unit)}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5 truncate">
                    {index.updatedAt || index.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
