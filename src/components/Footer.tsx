import { ArrowUpRight, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/people';
import { UltraTalksLogo } from './Media';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-[#062B33] text-white hex-pattern-dark border-t border-[#1EB5B8]/20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Institucional */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink('/', e)}
              aria-label="UltraTalks — Ir para o início"
              className="inline-flex items-center"
            >
              <UltraTalksLogo variant="dark" />
            </a>
            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              A UltraTalks facilita o acesso a profissionais influentes no mercado de pagamentos
              e a conhecimento especializado: processos, riscos, tecnologia, legislação, negócios
              e tendências. Visa assim favorecer a evolução do ecossistema de meios de pagamento
              no Brasil.
            </p>
          </div>

          {/* Navegação */}
          <div className="md:col-span-3 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1EB5B8]">
              Navegação
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink('/', e)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="/artigos"
                  onClick={(e) => handleLink('/artigos', e)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Artigos &amp; Clippings
                </a>
              </li>
              <li>
                <a
                  href="/sobre"
                  onClick={(e) => handleLink('/sobre', e)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Sobre a UltraTalks
                </a>
              </li>
              <li>
                <a
                  href="/contato"
                  onClick={(e) => handleLink('/contato', e)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Contato
                </a>
              </li>
              <li>
                <a
                  href="/privacidade"
                  onClick={(e) => handleLink('/privacidade', e)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </div>

          {/* Contato e Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1EB5B8]">
              Canais Oficiais
            </div>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center gap-2.5 text-white/85 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1EB5B8] shrink-0" />
                <span>{SOCIAL_LINKS.email}</span>
              </a>
              <a
                href={SOCIAL_LINKS.newsletter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#1EB5B8] transition-colors"
              >
                <span>Newsletter ClippInsiders no LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
            <p className="text-xs text-white/55 leading-relaxed pt-2">
              A UltraTalks não solicita dados pessoais, senhas ou informações financeiras por
              telefone, WhatsApp ou SMS.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <span>© {new Date().getFullYear()} UltraTalks. Todos os direitos reservados.</span>
          <a
            href="/privacidade"
            onClick={(e) => handleLink('/privacidade', e)}
            className="hover:text-white transition-colors"
          >
            Política de Privacidade (LGPD)
          </a>
        </div>
      </div>
    </footer>
  );
}
