import { RouteMatch } from '../types/editorial';

export function parseRoute(pathname: string, search = ''): RouteMatch {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const searchParams = new URLSearchParams(search);
  const params: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    params[key] = value;
  });

  if (cleanPath === '/' || cleanPath === '/ultratalks') {
    return { name: 'home', params };
  }
  if (cleanPath === '/artigos' || cleanPath === '/ultratalks/artigos') {
    return { name: 'artigos', params };
  }
  const articleMatch = cleanPath.match(/^(?:\/ultratalks)?\/artigos\/([^/]+)$/);
  if (articleMatch) {
    return {
      name: 'artigo',
      slug: decodeURIComponent(articleMatch[1]),
      params,
    };
  }
  if (cleanPath === '/sobre' || cleanPath === '/ultratalks/sobre') {
    return { name: 'sobre', params };
  }
  if (cleanPath === '/contato' || cleanPath === '/ultratalks/contato') {
    return { name: 'contato', params };
  }
  if (cleanPath === '/privacidade' || cleanPath === '/ultratalks/privacidade') {
    return { name: 'privacidade', params };
  }
  return { name: 'home', params };
}

export function buildArticlesHref(options: {
  tipo?: string;
  categoria?: string;
  autor?: string;
  q?: string;
  pagina?: number;
}): string {
  const sp = new URLSearchParams();
  if (options.tipo && options.tipo !== 'todos') sp.set('tipo', options.tipo);
  if (options.categoria && options.categoria !== 'todas') sp.set('categoria', options.categoria);
  if (options.autor) sp.set('autor', options.autor);
  if (options.q?.trim()) sp.set('q', options.q.trim());
  if (options.pagina && options.pagina > 1) sp.set('pagina', String(options.pagina));
  const qs = sp.toString();
  return qs ? `/artigos?${qs}` : '/artigos';
}
