import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, FolderOpen, LayoutGrid, List, Plus } from 'lucide-react';
import { PortfolioProject, ProjectFolder } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  activeFolder: 'all' | ProjectFolder;
  onChangeFolder: (folder: 'all' | ProjectFolder) => void;
  t: UITranslations;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenAddProject: () => void;
  onGoToCv: () => void;
}

export function ProjectsSection({
  projects,
  activeFolder,
  onChangeFolder,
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
    <section id="projectes" className="relative border-t border-white/15 bg-[#5a0616] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2D7DC]">
              {t.projects.sectionLabel}
            </span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#FAF8F5] sm:text-5xl md:text-6xl">
              {t.projects.sectionTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F2D7DC]">
              {t.projects.sectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-[#FAF8F5] p-1">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#5a0616] transition hover:bg-[#F8EFF1]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t.projects.addProjectCta.replace('+ ', '')}</span>
            </button>
          </div>
        </div>

        {/* Folder Classification Tabs: Treballs de Classe / Treballs Extra / Tots / CV */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-white/20 pb-6">
          <button
            type="button"
            onClick={() => onChangeFolder('classe')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeFolder === 'classe'
                ? 'bg-[#FAF8F5] text-[#5a0616] shadow-md'
                : 'border border-white/35 bg-[#5a0616] text-[#FAF8F5] hover:bg-white/10'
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
                ? 'bg-[#FAF8F5] text-[#5a0616] shadow-md'
                : 'border border-white/35 bg-[#5a0616] text-[#FAF8F5] hover:bg-white/10'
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
                ? 'bg-[#FAF8F5] text-[#5a0616] shadow-md'
                : 'border border-white/35 bg-[#5a0616] text-[#FAF8F5] hover:bg-white/10'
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
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#5a0616] transition hover:bg-white hover:text-[#5a0616]"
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

                    <div className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#5a0616] text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-medium text-[#5a0616] sm:text-3xl">
                      {project.title}
                    </h3>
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
              <div className="divide-y divide-white/20 border-y border-white/20 lg:col-span-7">
                {filteredProjects.map((project) => {
                  const isActive = hoveredProject?.id === project.id;
                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setHoveredIndexId(project.id)}
                      onClick={() => onSelectProject(project)}
                      className="group cursor-pointer px-3 py-6 transition-colors hover:bg-white/10"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <h3 className="font-serif text-2xl font-medium text-[#FAF8F5] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
                            {project.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-3">
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform ${
                              isActive
                                ? 'translate-x-0.5 -translate-y-0.5 text-[#FAF8F5]'
                                : 'text-[#F2D7DC]'
                            }`}
                          />
                        </div>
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
                      <h4 className="mt-1 font-serif text-2xl font-medium text-[#5a0616]">
                        {hoveredProject.title}
                      </h4>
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
