import { getImageUrl } from '../config/media';
import { PARTNERS } from '../data/people';
import { Avatar, EditorialImage } from '../components/Media';

const TIMELINE = [
  {
    year: '2021',
    title: 'Criação da UltraTalks',
    description:
      'Em 2021, a UltraLinks, consolidada consultoria do ecossistema de pagamentos, composta pelos sócios Daniel Nery e Felipe Diniz, cria uma divisão de conteúdo, com foco na produção de um videocast mensal chamado UltraTalks.',
    image: getImageUrl('bg-criacao-ultratalks.jpg'),
    imageAlt: 'Criação da divisão UltraTalks em 2021',
    kicker: 'Marco 2021 · Origem',
  },
  {
    year: '2022',
    title: '17 lives incríveis',
    description:
      'Contando com sólida rede de contatos C-Level, 17 lives foram conduzidas até o final de 2022, abordando temas como CX no meio de pagamentos, buy now pay later, credenciadoras e subcredenciadoras, BaaS, fintechs, pagamentos crossborder, criptoativos, regulação e compliance.',
    image: getImageUrl('img-lives.jpg'),
    imageAlt: '17 lives executivas e gravações em estúdio da UltraTalks em 2022',
    kicker: 'Marco 2022 · Estúdio & Lives',
  },
  {
    year: '2023',
    title: 'Experiências únicas de aprendizado e networking',
    description:
      'Em fevereiro, com a chegada do novo sócio, Luiz Carlos Pereira, nasce a empresa UltraTalks, com foco em conteúdo de meios de pagamento, curadoria de qualidade e acesso a empresas e profissionais de relevância no ecossistema.',
    image: getImageUrl('img-curadoria.jpg'),
    imageAlt: 'Curadoria executiva e nascimento da empresa UltraTalks em 2023',
    kicker: 'Marco 2023 · Curadoria Executiva',
  },
  {
    year: '2024',
    title: 'Conteúdo diário',
    description:
      'Criação das séries Morning Talks e Finde Talk (trazendo diariamente informações sobre tecnologia, economia, investimentos, inovação, segurança de dados, governança, riscos e tendências) e novo formato do podcast UltraTalks gravado presencialmente em estúdios, ao vivo, superando 100 mil visualizações nas redes.',
    image: getImageUrl('img-networking.jpg'),
    imageAlt: 'Networking, ecossistema e estúdio presencial da UltraTalks em 2024',
    kicker: 'Marco 2024 · Networking & Ecossistema',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#062B33] text-white">
        <div className="absolute inset-0">
          <EditorialImage
            src={getImageUrl('bg-criacao-ultratalks.jpg')}
            alt="História e criação da UltraTalks"
            aspectClassName="h-full w-full"
            className="h-full w-full"
            tone="deep"
            darkOverlay
            compact
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062B33]/95 via-[#062B33]/80 to-[#062B33]/55" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1EB5B8]">
            Sobre a UltraTalks
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-2.5 max-w-3xl leading-[1.16]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Conhecimento especializado para evoluir o ecossistema de pagamentos no Brasil
          </h1>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed mt-5 max-w-2xl">
            A UltraTalks facilita o acesso a profissionais influentes no mercado de pagamentos e a
            conhecimento especializado: processos, riscos, tecnologia, legislação, negócios e
            tendências.
          </p>
        </div>
      </section>

      {/* Linha do Tempo 2021–2024 */}
      <section aria-label="Linha do tempo 2021 a 2024" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
            Nossa Trajetória
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#083D47] mt-1.5"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            De uma divisão de conteúdo a referência editorial no setor
          </h2>
        </div>

        <div className="space-y-12 lg:space-y-16">
          {TIMELINE.map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={item.year}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 lg:pb-16 border-b border-[#E2E8F0] last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="rounded-xl overflow-hidden border border-[#E2E8F0]">
                    <EditorialImage
                      src={item.image}
                      alt={item.imageAlt}
                      kicker={item.kicker}
                      title={item.title}
                      aspectClassName="aspect-[16/10]"
                      imgClassName={item.year === '2021' ? 'object-cover object-center' : 'object-cover'}
                      tone={idx % 2 === 0 ? 'petrol' : 'teal-slate'}
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-3 ${isEven ? 'lg:order-1' : ''}`}>
                  <div
                    className="text-4xl sm:text-5xl font-bold text-[#1EB5B8] tabular-nums leading-none"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {item.year}
                  </div>
                  <h3
                    className="text-2xl sm:text-[26px] font-semibold text-[#083D47] leading-snug pt-1"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quem Somos — Sócios */}
      <section
        aria-label="Quem somos — Sócios"
        className="bg-[#F4F8F9] border-t border-[#E2E8F0] py-16 lg:py-20"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
              Liderança &amp; Sociedade
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#083D47] mt-1.5"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Quem Somos
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] mt-2 leading-relaxed">
              Executivos e especialistas com trajetórias consolidadas em bancos, credenciadoras,
              subcredenciadoras, varejo, consultoria estratégica e M&amp;A.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNERS.map((partner) => (
              <article
                key={partner.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[#E2E8F0]">
                  <Avatar
                    src={partner.avatar}
                    name={partner.name}
                    initials={partner.initials}
                    sizeClassName="w-20 h-20"
                    textClassName="text-xl"
                  />
                  <div className="min-w-0">
                    <h3
                      className="text-xl font-semibold text-[#083D47] leading-snug"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {partner.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#158E91] mt-1">
                      {partner.role}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed flex-1">
                  {partner.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
