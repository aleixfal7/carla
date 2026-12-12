import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, FolderOpen, Layers, LayoutGrid, List, Play, Plus } from 'lucide-react';
import { Language, PortfolioProject, ProjectFolder } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  activeFolder: 'all' | ProjectFolder;
  onChangeFolder: (folder: 'all' | ProjectFolder) => void;
  lang: Language;
  t: UITranslations;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenAddProject: () => void;
  onGoToCv: () => void;
}

export function ProjectsSection({
  projects,
  activeFolder,
  onChangeFolder,
  lang,
  t,
  onSelectProject,
  onOpenAddProject,
  onGoToCv,
}: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
  const [hoveredIndexId, setHoveredIndexId] = useState<string | null>(
    projects[0]?.id ?? null
  );

  const classeCount = useMemo(
    () => projects.filter((p) => p.folder === 'classe').length,
    [projects]
  );
  const extraCount = useMemo(
    () => projects.filter((p) => p.folder === 'extra').length,
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeFolder === 'all') return projects;
    return projects.filter((p) => p.folder === activeFolder);
  }, [projects, activeFolder]);

  const hoveredProject =
    filteredProjects.find((p) => p.id === hoveredIndexId) ?? filteredProjects[0] ?? projects[0];

  return (
    <section id="projectes" className="relative border-t border-[#5a0616]/12 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
              {t.projects.sectionLabel}
            </span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#5a0616] sm:text-5xl md:text-6xl">
              {t.projects.sectionTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6B665E]">
              {t.projects.sectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#5a0616]/15 bg-[#FAF8F5] p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  viewMode === 'grid'
                    ? 'bg-[#5a0616] text-[#FAF8F5]'
                    : 'text-[#6B665E] hover:text-[#5a0616]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{t.projects.viewAllCards}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  viewMode === 'index'
                    ? 'bg-[#5a0616] text-[#FAF8F5]'
                    : 'text-[#6B665E] hover:text-[#5a0616]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>{t.projects.viewIndex}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenAddProject}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5a0616]/25 bg-[#F8EFF1] px-4 py-2 text-xs font-semibold text-[#5a0616] transition hover:bg-[#5a0616] hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t.projects.addProjectCta.replace('+ ', '')}</span>
            </button>
          </div>
        </div>

        {/* Folder Classification Tabs: Treballs de Classe / Treballs Extra / Tots / CV */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-[#5a0616]/12 pb-6">
          <button
            type="button"
            onClick={() => onChangeFolder('classe')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeFolder === 'classe'
                ? 'bg-[#5a0616] text-white shadow-md'
                : 'border border-[#5a0616]/20 bg-[#FAF8F5] text-[#5a0616] hover:bg-[#F8EFF1]'
            }`}
          >
            <FolderOpen className="h-3.5 w-3.5" />
            <span>{t.projects.folderClasse}</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px]">
              {String(classeCount).padStart(2, '0')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChangeFolder('extra')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeFolder === 'extra'
                ? 'bg-[#5a0616] text-white shadow-md'
                : 'border border-[#5a0616]/20 bg-[#FAF8F5] text-[#5a0616] hover:bg-[#F8EFF1]'
            }`}
          >
            <FolderOpen className="h-3.5 w-3.5" />
            <span>{t.projects.folderExtra}</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px]">
              {String(extraCount).padStart(2, '0')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChangeFolder('all')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeFolder === 'all'
                ? 'bg-[#5a0616] text-white shadow-md'
                : 'border border-[#5a0616]/20 bg-[#FAF8F5] text-[#5a0616] hover:bg-[#F8EFF1]'
            }`}
          >
            <span>{t.projects.folderAll}</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px]">
              {String(projects.length).padStart(2, '0')}
            </span>
          </button>

          <button
            type="button"
            onClick={onGoToCv}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#5a0616]/25 bg-white px-4 py-2 text-xs font-semibold text-[#5a0616] transition hover:bg-[#5a0616] hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{t.projects.viewCvShortcut}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Content Views */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key={`grid-${activeFolder}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                  onClick={() => onSelectProject(project)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#5a0616]/12 bg-[#FAF8F5] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5a0616] hover:shadow-2xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4DA]">
                    {project.videoSrc ? (
                      <video
                        src={project.videoSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}

                    <div className="absolute top-4 left-4 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#5a0616] shadow-xs">
                        {project.index}
                      </span>
                      <span className="rounded-full bg-[#5a0616]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FAF8F5] backdrop-blur-md">
                        {project.folder === 'classe'
                          ? t.projects.folderClasse
                          : t.projects.folderExtra}
                      </span>
                    </div>

                    {project.bundledParts && (
                      <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#5a0616] shadow-sm">
                        <Layers className="h-3 w-3" />
                        <span>4 in 1</span>
                      </div>
                    )}

                    {project.videoSrc && (
                      <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#5a0616] shadow-sm">
                        <Play className="h-3 w-3 fill-current" />
                        <span>GIF</span>
                      </div>
                    )}

                    <div className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#5a0616] text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6B665E]">
                        <span className="font-mono text-[#8A1C30]">{project.category[lang]}</span>
                        <span className="font-mono">{project.year}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#5a0616] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6B665E]">
                        {project.tagline[lang]}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#5a0616]/10 pt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#5a0616]/15 bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#5a0616]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`index-${activeFolder}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12"
            >
              <div className="divide-y divide-[#5a0616]/12 border-y border-[#5a0616]/12 lg:col-span-7">
                {filteredProjects.map((project) => {
                  const isActive = hoveredProject?.id === project.id;
                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setHoveredIndexId(project.id)}
                      onClick={() => onSelectProject(project)}
                      className="group cursor-pointer px-3 py-6 transition-colors hover:bg-[#FAF8F5]/80"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs font-semibold text-[#5a0616]">
                            {project.index}
                          </span>
                          <h3 className="font-serif text-2xl font-medium text-[#5a0616] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
                            {project.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="hidden font-mono text-xs text-[#6B665E] sm:inline">
                            {project.category[lang]}
                          </span>
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform ${
                              isActive
                                ? 'translate-x-0.5 -translate-y-0.5 text-[#5a0616]'
                                : 'text-[#6B665E]'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 pl-8">
                        {project.subSections[lang].map((sub, subIdx) => (
                          <span key={sub} className="font-mono text-[11px] text-[#6B665E]">
                            0.{project.index}.{subIdx + 1} {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {hoveredProject && (
                <div className="hidden lg:block lg:col-span-5">
                  <div
                    onClick={() => onSelectProject(hoveredProject)}
                    className="sticky top-28 cursor-pointer overflow-hidden rounded-3xl border border-[#5a0616]/15 bg-[#FAF8F5] p-4 shadow-xl transition hover:border-[#5a0616]"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAE4DA]">
                      {hoveredProject.videoSrc ? (
                        <video
                          src={hoveredProject.videoSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={hoveredProject.coverImage}
                          alt={hoveredProject.title}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="mt-4 px-1">
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#5a0616]">
                        <span>{hoveredProject.category[lang]}</span>
                        <span>{hoveredProject.year}</span>
                      </div>
                      <h4 className="mt-1 font-serif text-2xl font-medium text-[#5a0616]">
                        {hoveredProject.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#6B665E]">
                        {hoveredProject.clientOrBrief[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
