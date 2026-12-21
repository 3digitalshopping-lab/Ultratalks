import { ShieldAlert } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/people';

const SECTIONS = [
  {
    id: 'coleta',
    title: '1. Coleta de Dados Pessoais',
    paragraphs: [
      'A UltraTalks coleta informações pessoais fornecidas voluntariamente pelos visitantes por meio de formulários de contato, envio de comentários em publicações e inscrição na newsletter.',
      'Entre os dados eventualmente coletados estão nome, endereço de e-mail, empresa ou cargo informado e o conteúdo da mensagem enviada, utilizados exclusivamente para responder às solicitações, viabilizar interações editoriais e compartilhar comunicações relacionadas às atividades da UltraTalks.',
    ],
  },
  {
    id: 'cookies',
    title: '2. Cookies e Preferências de Navegação',
    paragraphs: [
      'Este portal utiliza cookies técnicos e de conveniência para otimizar a experiência de leitura e lembrar preferências básicas preenchidas pelo usuário (como nome e e-mail em formulários ou comentários).',
      'Esses cookies têm duração padrão de 1 (um) ano, salvo exclusão antecipada realizada diretamente pelo titular nas configurações de seu navegador.',
    ],
  },
  {
    id: 'midia',
    title: '3. Mídia Incorporada de Terceiros',
    paragraphs: [
      'Artigos e páginas da UltraTalks podem incluir conteúdos incorporados de terceiros — como vídeos, transmissões gravadas, publicações e apresentações (por exemplo, YouTube e LinkedIn).',
      'Mídias incorporadas comportam-se da mesma forma como se o visitante acessasse diretamente o site de origem, que poderá coletar dados, aplicar cookies e monitorar a interação conforme sua própria política de privacidade.',
    ],
  },
  {
    id: 'analytics',
    title: '4. Google Analytics e Estatísticas',
    paragraphs: [
      'Utilizamos ferramentas de análise de audiência, incluindo o Google Analytics, para compreender de forma agregada o volume de acessos, páginas mais lidas e desempenho editorial do portal.',
      'Esses indicadores apoiam a melhoria contínua do conteúdo oferecido aos leitores e não têm como finalidade comercializar dados pessoais identificáveis.',
    ],
  },
  {
    id: 'compartilhamento',
    title: '5. Compartilhamento com Fornecedores',
    paragraphs: [
      'A UltraTalks não vende dados pessoais. O compartilhamento ocorre apenas quando estritamente necessário com fornecedores e parceiros tecnológicos que apoiam a operação segura do portal, nas seguintes frentes:',
    ],
    list: [
      'Detecção e prevenção a fraudes, spam e acessos maliciosos;',
      'Infraestrutura de tecnologia, hospedagem e analytics de desempenho;',
      'Ferramentas de comunicação editorial e marketing relacionadas à newsletter.',
    ],
  },
  {
    id: 'direitos',
    title: '6. Direitos do Titular (LGPD)',
    paragraphs: [
      'Em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD), você pode solicitar a qualquer momento:',
    ],
    list: [
      'Confirmação da existência de tratamento e acesso aos dados pessoais mantidos;',
      'Correção de dados incompletos, inexatos ou desatualizados;',
      'Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;',
      'Portabilidade dos dados, observadas as normas aplicáveis;',
      'Revogação do consentimento e exclusão de cadastro de comunicações.',
    ],
  },
  {
    id: 'canal',
    title: '7. Canal de Privacidade',
    paragraphs: [
      `Para exercer seus direitos previstos na LGPD, esclarecer dúvidas sobre esta política ou solicitar a exclusão de seus registros, entre em contato pelo canal oficial: ${SOCIAL_LINKS.email}.`,
    ],
  },
  {
    id: 'seguranca',
    title: '8. Segurança dos Dados',
    paragraphs: [
      'Adotamos medidas técnicas e administrativas razoáveis para proteger os dados tratados contra acessos não autorizados, perda, alteração ou divulgação indevida, restringindo o acesso interno apenas a pessoas e sistemas autorizados.',
    ],
    highlight:
      'Aviso importante de segurança: a UltraTalks NÃO solicita dados pessoais, senhas, códigos de validação ou informações bancárias por telefone, WhatsApp ou SMS.',
  },
  {
    id: 'violacao',
    title: '9. Procedimentos em Caso de Violação de Dados',
    paragraphs: [
      'Caso seja identificado qualquer incidente de segurança que possa acarretar risco ou dano relevante aos titulares, a UltraTalks atuará prontamente para conter o incidente, apurar sua extensão técnica, mitigar efeitos e adotar as comunicações cabíveis aos titulares afetados e às autoridades competentes, nos termos da LGPD.',
    ],
  },
  {
    id: 'legislacao',
    title: '10. Legislação Aplicável e Foro',
    paragraphs: [
      'Esta Política de Privacidade é regida pela legislação da República Federativa do Brasil, especialmente pela Lei nº 13.709/2018 (LGPD) e pelo Marco Civil da Internet (Lei nº 12.965/2014). Eventuais controvérsias serão submetidas ao foro competente nos termos da lei brasileira.',
    ],
  },
];

export function PrivacyPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F4F8F9] border-b border-[#E2E8F0] py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
            Conformidade LGPD
          </p>
          <h1
            className="text-3xl sm:text-4xl font-semibold text-[#083D47] mt-1.5"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Política de Privacidade
          </h1>
          <p className="text-sm sm:text-[15px] text-[#475569] mt-2 max-w-2xl leading-relaxed">
            Transparência sobre como a UltraTalks coleta, utiliza, armazena e protege os dados
            pessoais de seus leitores, inscritos e parceiros.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Índice lateral */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#F4F8F9] border border-[#E2E8F0] rounded-xl p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#083D47] mb-4">
              Nesta página
            </div>
            <ul className="space-y-2 text-sm">
              {SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-[#475569] hover:text-[#083D47] transition-colors block py-0.5"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Conteúdo */}
          <div className="lg:col-span-8 max-w-[68ch] space-y-10">
            {SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-3 pb-8 border-b border-[#E2E8F0] last:border-b-0">
                <h2
                  className="text-xl sm:text-2xl font-semibold text-[#083D47]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {sec.title}
                </h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] sm:text-base text-[#334155] leading-[1.75]">
                    {p}
                  </p>
                ))}
                {sec.list && (
                  <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-[#334155] leading-relaxed">
                    {sec.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {sec.highlight && (
                  <div className="mt-4 bg-[#083D47] text-white rounded-lg p-5 flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-[#1EB5B8] shrink-0 mt-0.5" />
                    <p className="text-sm font-medium leading-relaxed text-white/95">
                      {sec.highlight}
                    </p>
                  </div>
                )}
              </section>
            ))}

            <div className="text-xs text-[#64748B] pt-2">
              Canal de atendimento ao titular:{' '}
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="text-[#083D47] font-semibold underline underline-offset-2"
              >
                {SOCIAL_LINKS.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
