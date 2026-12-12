import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Layers, Maximize2, X } from 'lucide-react';
import { Language, PortfolioProject } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface ProjectCaseStudyModalProps {
  project: PortfolioProject | null;
  allProjects: PortfolioProject[];
  lang: Language;
  t: UITranslations;
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectCaseStudyModal({
  project,
  allProjects,
  lang,
  t,
  onClose,
  onSelectProject,
}: ProjectCaseStudyModalProps) {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(
    null
  );
  const [activeBundleTab, setActiveBundleTab] = useState<string>('ALL');

  useEffect(() => {
    setActiveBundleTab('ALL');
  }, [project?.id]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) setLightboxImage(null);
        else onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, lightboxImage, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIdx + 1) % allProjects.length]
      : null;

  const visibleBundledParts = project.bundledParts
    ? activeBundleTab === 'ALL'
      ? project.bundledParts
      : project.bundledParts.filter((part) => part.id === activeBundleTab)
    : [];

  return (
    <AnimatePresence>
      <motion.div
        key={project.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#FAF8F5]"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-30 border-b border-[#5a0616]/12 bg-[#FAF8F5]/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-10">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-[#5a0616]/20 bg-white px-4 py-2 text-xs font-medium text-[#5a0616] transition hover:bg-[#5a0616] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.projects.backToProjects}</span>
            </button>

            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
              {t.projects.projectCounter} {project.index} /{' '}
              {String(allProjects.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              {project.pdfUrl && (
                <a
                  href={project.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden items-center gap-1.5 rounded-full bg-[#5a0616] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#3f040f] sm:inline-flex"
                >
                  <span>{t.projects.openOriginalPdf}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={t.nav.close}
                className="rounded-full p-2 text-[#5a0616] transition hover:bg-[#F8EFF1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Case Study Article Body */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-16"
        >
          {/* Header Metadata */}
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#5a0616]">
              <span>
                {project.folder === 'classe'
                  ? t.projects.folderClasse
                  : t.projects.folderExtra}
              </span>
              <span>·</span>
              <span>{project.category[lang]}</span>
              <span>·</span>
              <span className="text-[#6B665E]">{project.year}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl tracking-tight text-[#5a0616] sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#4F4A44] sm:text-xl">
              {project.clientOrBrief[lang]}
            </p>
          </div>

          {/* Hero Visual (Video loop or clickable zoomable image) */}
          {project.videoSrc ? (
            <div className="mt-10 overflow-hidden rounded-3xl border border-[#5a0616]/15 bg-[#171614] shadow-xl">
              <video
                src={project.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="mx-auto max-h-[540px] w-full object-contain"
              />
            </div>
          ) : (
            <div
              onClick={() =>
                setLightboxImage({
                  src: project.coverImage,
                  caption: `${project.title} — ${project.tagline[lang]}`,
                })
              }
              className="group relative mt-10 aspect-[16/9] cursor-zoom-in overflow-hidden rounded-3xl border border-[#5a0616]/15 bg-[#EAE4DA] shadow-xl"
            >
              <img
                src={project.coverImage}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#5a0616] shadow-md backdrop-blur-md">
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{t.projects.enlargeImage}</span>
              </div>
            </div>
          )}

          {/* 4-IN-1 BUNDLED PROJECTS VIEWER (Place Branding Els Pirineus) */}
          {project.bundledParts && project.bundledParts.length > 0 && (
            <section className="mt-14 rounded-3xl border-2 border-[#5a0616]/18 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#5a0616]/12 pb-6 md:flex-row md:items-center">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{t.projects.bundledBadge}</span>
                  </div>
                  <h2 className="mt-1 font-serif text-3xl text-[#5a0616]">
                    {project.title}
                  </h2>
                </div>

                {/* 4 Sub-project Tabs */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveBundleTab('ALL')}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                      activeBundleTab === 'ALL'
                        ? 'bg-[#5a0616] text-white'
                        : 'bg-[#FAF8F5] text-[#5a0616] hover:bg-[#F8EFF1]'
                    }`}
                  >
                    {t.projects.bundledAllTab}
                  </button>
                  {project.bundledParts.map((part) => (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setActiveBundleTab(part.id)}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                        activeBundleTab === part.id
                          ? 'bg-[#5a0616] text-white'
                          : 'bg-[#FAF8F5] text-[#5a0616] hover:bg-[#F8EFF1]'
                      }`}
                    >
                      {part.index}. {part.title[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-12">
                {visibleBundledParts.map((part) => (
                  <div
                    key={part.id}
                    className="rounded-2xl border border-[#5a0616]/12 bg-[#FAF8F5] p-5 md:p-7"
                  >
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#5a0616]">
                          {part.index} / 04
                        </span>
                        <h3 className="mt-1 font-serif text-2xl font-medium text-[#5a0616] sm:text-3xl">
                          {part.title[lang]}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#8A1C30]">
                          {part.subtitle[lang]}
                        </p>
                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4F4A44]">
                          {part.description[lang]}
                        </p>
                      </div>

                      {part.pdfUrl && (
                        <a
                          href={part.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#5a0616] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#3f040f]"
                        >
                          <span>{t.projects.openOriginalPdf}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                      {part.pages.map((pageSrc, pIdx) => (
                        <button
                          key={pageSrc}
                          type="button"
                          onClick={() =>
                            setLightboxImage({
                              src: pageSrc,
                              caption: `${part.title[lang]} — Pàgina ${pIdx + 1}`,
                            })
                          }
                          className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#5a0616]/15 bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#5a0616] hover:shadow-md"
                        >
                          <img
                            src={pageSrc}
                            alt={`${part.title[lang]} ${pIdx + 1}`}
                            className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute bottom-2 right-2 rounded-full bg-[#5a0616]/85 px-2 py-0.5 font-mono text-[10px] text-white">
                            p.{pIdx + 1}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Grid: In-Page TOC + Narrative Breakdown */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-[#5a0616]/12 bg-white p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a0616]">
                  Fitxa del Treball
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#6B665E]">
                  <li>
                    <a href="#cs-challenge" className="transition hover:text-[#5a0616]">
                      {t.projects.tocChallenge}
                    </a>
                  </li>
                  <li>
                    <a href="#cs-insight" className="transition hover:text-[#5a0616]">
                      {t.projects.tocInsight}
                    </a>
                  </li>
                  <li>
                    <a href="#cs-strategy" className="transition hover:text-[#5a0616]">
                      {t.projects.tocStrategy}
                    </a>
                  </li>
                  <li>
                    <a href="#cs-deliverables" className="transition hover:text-[#5a0616]">
                      {t.projects.tocDeliverables}
                    </a>
                  </li>
                  <li>
                    <a href="#cs-results" className="transition hover:text-[#5a0616]">
                      {t.projects.tocResults}
                    </a>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#5a0616]/10 pt-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F8EFF1] px-2.5 py-1 font-mono text-[10px] text-[#5a0616]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            <div className="space-y-12 lg:col-span-8">
              <section id="cs-challenge" className="scroll-mt-24">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                  {t.projects.challengeLabel}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-[#171614]">
                  {project.challenge[lang]}
                </p>
              </section>

              <section id="cs-insight" className="scroll-mt-24 border-t border-[#5a0616]/12 pt-10">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                  {t.projects.insightLabel}
                </h2>
                <blockquote className="mt-3 border-l-2 border-[#5a0616] pl-5 font-serif text-2xl italic leading-snug text-[#5a0616]">
                  “{project.insight[lang]}”
                </blockquote>
              </section>

              <section id="cs-strategy" className="scroll-mt-24 border-t border-[#5a0616]/12 pt-10">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                  {t.projects.strategyLabel}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4F4A44] sm:text-lg">
                  {project.strategy[lang]}
                </p>
              </section>

              {/* Deliverables Gallery */}
              <section
                id="cs-deliverables"
                className="scroll-mt-24 border-t border-[#5a0616]/12 pt-10"
              >
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                  {t.projects.deliverablesLabel}
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {project.deliverables.map((del) => (
                    <div
                      key={del.id}
                      onClick={() =>
                        setLightboxImage({
                          src: del.image,
                          caption: `${del.title[lang]} — ${del.caption[lang]}`,
                        })
                      }
                      className="group cursor-zoom-in overflow-hidden rounded-2xl border border-[#5a0616]/12 bg-white transition hover:border-[#5a0616] hover:shadow-md"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#EAE4DA]">
                        <img
                          src={del.image}
                          alt={del.title[lang]}
                          className="h-full w-full object-contain bg-white p-1 transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-serif text-xl font-medium text-[#5a0616]">
                          {del.title[lang]}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#6B665E]">
                          {del.caption[lang]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Results */}
              <section id="cs-results" className="scroll-mt-24 border-t border-[#5a0616]/12 pt-10">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                  {t.projects.resultsLabel}
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.results[lang].map((res, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-[#5a0616]/10 bg-white p-4 text-sm text-[#171614]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5a0616]" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* Next Project Loop CTA */}
          {nextProject && (
            <div className="mt-20 border-t border-[#5a0616]/15 pt-12">
              <button
                type="button"
                onClick={() => {
                  onSelectProject(nextProject);
                  window.scrollTo({ top: 0 });
                }}
                className="group flex w-full flex-col items-start justify-between gap-4 rounded-3xl border border-[#5a0616]/15 bg-white p-8 text-left transition hover:border-[#5a0616] hover:shadow-xl sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                    {t.projects.nextProject} · {nextProject.index}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#5a0616] sm:text-4xl">
                    {nextProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#6B665E]">{nextProject.category[lang]}</p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5a0616] text-white transition group-hover:translate-x-1 group-hover:bg-[#3f040f]">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </button>
            </div>
          )}
        </motion.article>

        {/* Image Lightbox */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#171614]/92 p-6 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="max-h-[82vh] max-w-full rounded-2xl bg-white object-contain shadow-2xl"
              />
              <p className="mt-4 max-w-2xl text-center text-sm text-[#FAF8F5]/90">
                {lightboxImage.caption}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
