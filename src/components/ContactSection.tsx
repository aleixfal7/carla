import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send, SlidersHorizontal } from 'lucide-react';
import { Language, PortfolioProfile } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface ContactSectionProps {
  profile: PortfolioProfile;
  lang: Language;
  t: UITranslations;
  onOpenEditor: () => void;
}

export function ContactSection({ profile, lang, t, onOpenEditor }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(
      formState.subject || `Contacte Portafoli · ${formState.name}`
    );
    const mailtoBody = encodeURIComponent(
      `${formState.message}\n\n—\n${formState.name} (${formState.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSent(true);
  };

  return (
    <footer
      id="contacte"
      role="contentinfo"
      className="relative border-t border-[#5a0616]/15 bg-[#5a0616] pt-24 pb-28 text-[#FAF8F5] md:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2D7DC]">
          {t.contact.sectionLabel}
        </span>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
          {t.contact.sectionTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F2D7DC]/85">
          {t.contact.subtitle}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2D7DC]/70">
                {t.contact.directChannels}
              </h3>

              <div className="mt-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/8 p-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#F2D7DC]" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium hover:underline sm:text-base"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-mono text-[11px] transition hover:bg-white/25"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copied ? t.contact.copied : t.contact.copyEmail}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/8 p-4 transition hover:bg-white/15"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-[#F2D7DC]" />
                      <span className="text-sm">{profile.phone}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#F2D7DC]/80" />
                  </a>

                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(profile.city)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/8 p-4 transition hover:bg-white/15"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-[#F2D7DC]" />
                      <span className="text-sm">{profile.city}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#F2D7DC]/80" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/8 p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2D7DC]">
                {t.contact.availabilityTitle}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#FAF8F5]/90">
                <li>• {profile.availability.period[lang]}</li>
                <li>• {profile.availability.schedule[lang]}</li>
                <li>• {profile.availability.hours[lang]}</li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/15 pt-4">
                <a
                  href={profile.universityUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#F2D7DC] hover:text-white"
                >
                  <span>Blanquerna · URL</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#F2D7DC] hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#F2D7DC] hover:text-white"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-white">{t.contact.formTitle}</h3>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-500/15 p-6">
                  <p className="font-serif text-xl text-white">{t.contact.sentTitle}</p>
                  <p className="mt-1 text-sm text-[#FAF8F5]/85">{t.contact.sentDesc}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setFormState({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#5a0616]"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                  />
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-6 py-3 text-sm font-semibold text-[#5a0616] transition hover:bg-white"
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.contact.sendButton}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#F2D7DC]/70 sm:flex-row sm:items-center">
          <p>{t.contact.copyright}</p>
          <button
            type="button"
            onClick={onOpenEditor}
            className="no-print inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 font-mono text-[11px] text-[#FAF8F5]/90 transition hover:border-white hover:text-white"
          >
            <SlidersHorizontal className="h-3 w-3" />
            <span>{t.nav.editMode}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
