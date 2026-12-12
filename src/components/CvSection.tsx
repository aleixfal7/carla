import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Download, FileText, GraduationCap, Maximize2, Printer, X } from 'lucide-react';
import { ExperienceItem, Language, LanguageSkill, PortfolioProfile, SkillGroup } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface CvSectionProps {
  profile: PortfolioProfile;
  timeline: ExperienceItem[];
  languages: LanguageSkill[];
  tools: SkillGroup;
  lang: Language;
  t: UITranslations;
}

export function CvSection({
  profile,
  timeline,
  languages,
  tools,
  lang,
  t,
}: CvSectionProps) {
  const [filter, setFilter] = useState<'all' | 'experience' | 'education'>('all');
  const [previewOpen, setPreviewOpen] = useState(false);

  const filtered = useMemo(() => {
    if (filter === 'all') return timeline;
    return timeline.filter((item) => item.type === filter);
  }, [timeline, filter]);

  return (
    <section id="cv" className="relative border-t border-[#5a0616]/12 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Header & Actions */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
              {t.cv.sectionLabel}
            </span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#5a0616] sm:text-5xl">
              {t.cv.sectionTitle}
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#5a0616]/25 bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#5a0616] transition hover:bg-[#5a0616] hover:text-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{t.cv.previewModalBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-[#5a0616]/25 bg-white px-4 py-2 text-xs font-medium text-[#5a0616] transition hover:bg-[#F8EFF1]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{t.cv.printPdfBtn}</span>
            </button>

            {profile.cvPdfUrl && (
              <a
                href={profile.cvPdfUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-1.5 rounded-full bg-[#5a0616] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#3f040f]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.cv.downloadPdfBtn}</span>
              </a>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="no-print mt-8 flex flex-wrap gap-2">
          {(
            [
              { key: 'all', label: t.cv.filterAll },
              { key: 'experience', label: t.cv.filterExperience },
              { key: 'education', label: t.cv.filterEducation },
            ] as const
          ).map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setFilter(btn.key)}
              className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${
                filter === btn.key
                  ? 'bg-[#5a0616] text-[#FAF8F5]'
                  : 'border border-[#5a0616]/15 bg-[#FAF8F5] text-[#6B665E] hover:text-[#5a0616]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Interactive Timeline + Original CV Preview Card */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="divide-y divide-[#5a0616]/12 border-y border-[#5a0616]/12 lg:col-span-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#5a0616]">
                      {item.type === 'education' ? (
                        <GraduationCap className="h-3.5 w-3.5" />
                      ) : (
                        <Briefcase className="h-3.5 w-3.5" />
                      )}
                      {item.period}
                    </span>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#6B665E]">
                      {item.location}
                    </p>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="font-serif text-2xl font-medium text-[#5a0616]">
                      {item.role[lang]}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#8A1C30]">
                      {item.organization}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B665E]">
                      {item.summary[lang]}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right Highlight Card: Real CV Thumbnail + Snapshot */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-5 rounded-3xl border border-[#5a0616]/15 bg-[#FAF8F5] p-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a0616]">
                  {t.cv.availabilityLabel}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#5a0616]">
                  {profile.fullName}
                </h3>
                <p className="mt-1 text-sm text-[#6B665E]">{profile.degree[lang]}</p>
              </div>

              {profile.cvImage && (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#5a0616]/20 bg-white shadow-sm transition hover:border-[#5a0616] hover:shadow-lg"
                >
                  <img
                    src={profile.cvImage}
                    alt={`CV ${profile.fullName}`}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#5a0616]/90 px-3.5 py-2 text-xs font-medium text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5" />
                      {t.cv.viewOriginalCvBtn}
                    </span>
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>
                </button>
              )}

              <div className="border-t border-[#5a0616]/12 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a0616]">
                  {t.skills.languagesLabel}
                </p>
                <div className="mt-3 space-y-2">
                  {languages.map((item) => (
                    <div
                      key={item.language.en}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="font-medium text-[#171614]">{item.language[lang]}</span>
                      <span className="font-mono text-xs font-semibold text-[#5a0616]">
                        {item.level[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Original CV Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/75 p-4 backdrop-blur-sm"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#5a0616]/15 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#5a0616]">
                  {t.cv.modalTitle}
                </span>
                <div className="flex items-center gap-2">
                  {profile.cvPdfUrl && (
                    <a
                      href={profile.cvPdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      download
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#5a0616] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#3f040f]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#5a0616]/25 px-3.5 py-1.5 text-xs font-medium text-[#5a0616] hover:bg-[#F8EFF1]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    className="rounded-full p-2 text-[#5a0616] hover:bg-[#F8EFF1]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {profile.cvImage ? (
                <div className="mt-6 flex justify-center rounded-2xl bg-[#FAF8F5] p-3">
                  <img
                    src={profile.cvImage}
                    alt={t.cv.modalTitle}
                    className="max-h-[75vh] w-auto rounded-xl object-contain shadow-md"
                  />
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  <h3 className="font-serif text-3xl text-[#5a0616]">{profile.fullName}</h3>
                  {timeline.map((item) => (
                    <div key={item.id} className="border-l-2 border-[#5a0616] pl-4">
                      <p className="font-mono text-xs text-[#5a0616]">
                        {item.period} · {item.organization}
                      </p>
                      <h4 className="font-serif text-lg text-[#5a0616]">{item.role[lang]}</h4>
                      <p className="text-xs text-[#6B665E]">{item.summary[lang]}</p>
                    </div>
                  ))}
                  <p className="text-xs text-[#6B665E]">
                    {tools.items.map((x) => x.name).join(' · ')}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
