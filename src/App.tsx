import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuickSearchModal } from './components/QuickSearchModal';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { parseRoute } from './utils/router';

export default function App() {
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname,
    search: window.location.search,
  }));
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((href: string, options?: { replace?: boolean }) => {
    const url = new URL(href, window.location.origin);
    if (options?.replace) {
      window.history.replaceState({}, '', `${url.pathname}${url.search}`);
    } else {
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setLocationState({
      pathname: url.pathname,
      search: url.search,
    });
  }, []);

  const route = parseRoute(locationState.pathname, locationState.search);

  useEffect(() => {
    const titles: Record<typeof route.name, string> = {
      home: 'UltraTalks — Conteúdo e Inteligência em Meios de Pagamento',
      artigos: 'Artigos & Clippings — UltraTalks',
      artigo: 'Publicação — UltraTalks',
      sobre: 'Sobre a UltraTalks — História e Sócios',
      contato: 'Contato — UltraTalks',
      privacidade: 'Política de Privacidade (LGPD) — UltraTalks',
    };
    if (route.name !== 'artigo') {
      document.title = titles[route.name];
    }
  }, [route.name]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Header
        activeRoute={route.name}
        onNavigate={(href) => navigate(href)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {route.name === 'home' && <HomePage onNavigate={navigate} />}
        {route.name === 'artigos' && (
          <ArticlesPage params={route.params} onNavigate={navigate} />
        )}
        {route.name === 'artigo' && (
          <ArticleDetailPage slug={route.slug} onNavigate={navigate} />
        )}
        {route.name === 'sobre' && <AboutPage />}
        {route.name === 'contato' && <ContactPage />}
        {route.name === 'privacidade' && <PrivacyPage />}
      </main>

      <Footer onNavigate={(href) => navigate(href)} />

      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={(href) => navigate(href)}
      />
    </div>
  );
}
