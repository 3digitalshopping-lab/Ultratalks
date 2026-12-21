import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/people';
import {
  ContactFormErrors,
  ContactFormValues,
  validateContactForm,
} from '../utils/editorial';

const SUBJECT_OPTIONS = [
  'Pauta Editorial ou Artigo',
  'Participação em Painel / Videocast',
  'Patrocínio e Apoio Institucional',
  'Parceria de Eventos',
  'Assessoria / Imprensa',
  'Outro assunto',
];

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  company: '',
  subject: SUBJECT_OPTIONS[0],
  message: '',
};

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <section className="bg-[#F4F8F9] border-b border-[#E2E8F0] py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#158E91]">
            Fale Conosco
          </p>
          <h1
            className="text-3xl sm:text-4xl font-semibold text-[#083D47] mt-1.5"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Contato
          </h1>
          <p className="text-sm sm:text-[15px] text-[#475569] mt-2 max-w-2xl leading-relaxed">
            Envie sugestões de pauta, convites para painéis, propostas de apoio ou dúvidas sobre
            nosso conteúdo editorial.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Formulário */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F7F7] text-[#083D47] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#158E91]" />
                </div>
                <h2
                  className="text-2xl font-semibold text-[#083D47]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Mensagem registrada com sucesso
                </h2>
                <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                  Obrigado, <strong className="text-[#0F172A]">{values.name}</strong>. Sua
                  solicitação sobre <strong className="text-[#0F172A]">{values.subject}</strong> foi
                  validada. Para atendimento direto imediato, escreva para{' '}
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="text-[#083D47] font-semibold underline underline-offset-2"
                  >
                    {SOCIAL_LINKS.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setValues(INITIAL_VALUES);
                    setErrors({});
                    setSubmitted(false);
                  }}
                  className="mt-2 px-5 py-2.5 rounded-md border border-[#083D47] text-[#083D47] text-xs font-semibold hover:bg-[#083D47] hover:text-white transition-colors cursor-pointer"
                >
                  Enviar nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2
                    className="text-xl sm:text-2xl font-semibold text-[#083D47]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Envie uma mensagem
                  </h2>
                  <p className="text-xs text-[#475569] mt-1">
                    Campos marcados com * são obrigatórios.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#083D47] mb-1.5"
                    >
                      Nome *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Seu nome completo"
                      className={`w-full h-11 px-3.5 text-sm rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                        errors.name
                          ? 'border-[#B91C1C]'
                          : 'border-[#CBD5E1] focus:border-[#1EB5B8]'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="text-xs text-[#B91C1C] mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#083D47] mb-1.5"
                    >
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="voce@empresa.com.br"
                      className={`w-full h-11 px-3.5 text-sm rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                        errors.email
                          ? 'border-[#B91C1C]'
                          : 'border-[#CBD5E1] focus:border-[#1EB5B8]'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-xs text-[#B91C1C] mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#083D47] mb-1.5"
                    >
                      Empresa / Cargo
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={values.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Ex.: Diretor de Produto · Fintech"
                      className="w-full h-11 px-3.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1EB5B8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#083D47] mb-1.5"
                    >
                      Assunto *
                    </label>
                    <select
                      id="contact-subject"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      className="w-full h-11 px-3.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:border-[#1EB5B8] focus:outline-none"
                    >
                      {SUBJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#083D47] mb-1.5"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Escreva sua mensagem, sugestão de tema ou proposta..."
                    className={`w-full px-3.5 py-3 text-sm rounded-lg border bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none resize-y ${
                      errors.message
                        ? 'border-[#B91C1C]'
                        : 'border-[#CBD5E1] focus:border-[#1EB5B8]'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-xs text-[#B91C1C] mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center h-11 px-7 rounded-md bg-[#083D47] hover:bg-[#062B33] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Enviar mensagem
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Canais Diretos */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#F4F8F9] border border-[#E2E8F0] rounded-xl p-6 sm:p-7 space-y-5">
              <h2
                className="text-xl font-semibold text-[#083D47]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Canais Oficiais
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#158E91] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                      E-mail editorial e institucional
                    </div>
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="text-base font-semibold text-[#083D47] hover:text-[#158E91] transition-colors break-all"
                    >
                      {SOCIAL_LINKS.email}
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0]">
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#475569] mb-1.5">
                    Newsletter Oficial
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed mb-3">
                    Acompanhe a curadoria semanal ClippInsiders diretamente no LinkedIn.
                  </p>
                  <a
                    href={SOCIAL_LINKS.newsletter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#083D47] hover:text-[#158E91] transition-colors"
                  >
                    <span>Acessar ClippInsiders no LinkedIn</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#083D47] text-white rounded-xl p-6 sm:p-7 hex-pattern-dark">
              <div className="flex items-center gap-2.5 text-[#1EB5B8] mb-2">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                  Aviso de Segurança
                </span>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                A UltraTalks não solicita senhas, códigos de verificação ou dados pessoais sensíveis
                por telefone, WhatsApp ou SMS. Toda comunicação oficial ocorre exclusivamente pelo
                domínio <strong>@ultratalks.com.br</strong>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
