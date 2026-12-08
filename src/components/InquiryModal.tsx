import { CheckCircle2, Mail, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { TranslationContent } from '../i18n/translations';
import { InquiryContext } from '../types';

interface InquiryModalProps {
  isOpen: boolean;
  context: InquiryContext | null;
  onClose: () => void;
  copy: TranslationContent['inquiry'];
}

export function InquiryModal({ isOpen, context, onClose, copy }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState(copy.countries[0] ?? 'Brasil');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [subject, setSubject] = useState(context?.subject ?? '');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubject(context?.subject ?? '');
    setSubmitted(false);
  }, [context, isOpen]);

  useEffect(() => {
    setCountry(copy.countries[0] ?? 'Brasil');
  }, [copy.countries]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(`[JECA AUTO B2B] ${subject || 'Cotización / Alianza B2B'}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmpresa: ${company}\nPaís: ${country}\nCorreo: ${email}\nWhatsApp: ${whatsapp}\nInterés: ${subject}\nNotas: ${notes}`
    );
    return `mailto:jerryyang@jecaauto.com?subject=${mailSubject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-xl bg-[#121215] border border-zinc-800 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeBtn}
          className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-zinc-800 border border-zinc-700 mx-auto flex items-center justify-center text-zinc-100">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 id="inquiry-modal-title" className="font-display text-2xl font-semibold text-zinc-100">
              {copy.successTitle}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm mx-auto">
              {copy.successBody}
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-zinc-700 text-zinc-200 hover:bg-zinc-800 text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{copy.directEmailBtn}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors cursor-pointer"
              >
                {copy.closeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-8">
              <h3 id="inquiry-modal-title" className="font-display text-xl sm:text-2xl font-semibold text-zinc-100">
                {copy.title}
              </h3>
              <p className="text-sm text-zinc-400 mt-1">{copy.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  {copy.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  {copy.companyLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  {copy.countryLabel}
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                >
                  {copy.countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  {copy.whatsappLabel}
                </label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+55 / +52 / +56..."
                  className="w-full px-3 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                {copy.emailLabel} *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                {copy.subjectLabel}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                {copy.notesLabel}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500 resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors cursor-pointer"
              >
                {copy.submitBtn}
              </button>
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-zinc-700 text-zinc-200 hover:bg-zinc-800 text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{copy.directEmailBtn}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
