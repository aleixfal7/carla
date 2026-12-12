import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { Language, PortfolioData, PortfolioProject, ProjectFolder } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface PortfolioEditorModalProps {
  isOpen: boolean;
  initialTab?: 'profile' | 'add' | 'export';
  data: PortfolioData;
  lang: Language;
  t: UITranslations;
  onClose: () => void;
  onUpdateData: (next: PortfolioData) => void;
  onResetDemo: () => void;
}

export function PortfolioEditorModal({
  isOpen,
  initialTab = 'add',
  data,
  lang,
  t,
  onClose,
  onUpdateData,
  onResetDemo,
}: PortfolioEditorModalProps) {
  const [tab, setTab] = useState<'profile' | 'add' | 'export'>(initialTab);
  const [newTitle, setNewTitle] = useState('');
  const [newFolder, setNewFolder] = useState<ProjectFolder>('classe');
  const [newCategory, setNewCategory] = useState('Branding · Direcció d’Art');
  const [newSubject, setNewSubject] = useState('Blanquerna (URL) · Projecte');
  const [newYear, setNewYear] = useState('2026');
  const [newTagline, setNewTagline] = useState('');
  const [newChallenge, setNewChallenge] = useState('');
  const [newStrategy, setNewStrategy] = useState('');
  const [newCover, setNewCover] = useState('/images/folder-classe.svg');

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [isOpen, initialTab]);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onResult(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const nextIdx = String(data.projects.length + 1).padStart(2, '0');
    const created: PortfolioProject = {
      id: `proj-custom-${Date.now()}`,
      index: nextIdx,
      slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      folder: newFolder,
      title: newTitle.trim(),
      category: { ca: newCategory, es: newCategory, en: newCategory },
      subject: { ca: newSubject, es: newSubject, en: newSubject },
      year: newYear || '2026',
      clientOrBrief: {
        ca: newTagline || newTitle,
        es: newTagline || newTitle,
        en: newTagline || newTitle,
      },
      tagline: {
        ca: newTagline || 'Projecte desenvolupat per Carla Gascó Brull.',
        es: newTagline || 'Proyecto desarrollado por Carla Gascó Brull.',
        en: newTagline || 'Project developed by Carla Gascó Brull.',
      },
      coverImage: newCover || '/images/folder-classe.svg',
      accentColor: '#5a0616',
      tags: ['Portafoli', newFolder === 'classe' ? 'Classe' : 'Extra'],
      subSections: {
        ca: ['Brief', 'Estratègia', 'Execució'],
        es: ['Brief', 'Estrategia', 'Ejecución'],
        en: ['Brief', 'Strategy', 'Execution'],
      },
      challenge: {
        ca: newChallenge || 'Definició del repte estratègic i creatiu.',
        es: newChallenge || 'Definición del reto estratégico y creativo.',
        en: newChallenge || 'Strategic and creative challenge definition.',
      },
      insight: {
        ca: 'Connexió emocional i rellevància cultural per al públic objectiu.',
        es: 'Conexión emocional y relevancia cultural para el público objetivo.',
        en: 'Emotional connection and cultural relevance for the target audience.',
      },
      strategy: {
        ca: newStrategy || 'Desenvolupament integral de la proposta visual i comunicativa.',
        es: newStrategy || 'Desarrollo integral de la propuesta visual y comunicativa.',
        en: newStrategy || 'End-to-end visual and communication strategy.',
      },
      results: {
        ca: ['Peça principal i aplicacions presentades.'],
        es: ['Pieza principal y aplicaciones presentadas.'],
        en: ['Primary deliverable and applications presented.'],
      },
      deliverables: [
        {
          id: `del-${Date.now()}`,
          title: { ca: 'Peça Principal', es: 'Pieza Principal', en: 'Primary Deliverable' },
          caption: { ca: newTitle, es: newTitle, en: newTitle },
          image: newCover || '/images/folder-classe.svg',
        },
      ],
    };

    onUpdateData({
      ...data,
      projects: [...data.projects, created],
    });

    setNewTitle('');
    setNewTagline('');
    setNewChallenge('');
    setNewStrategy('');
    onClose();
  };

  const handleDeleteProject = (id: string) => {
    const remaining = data.projects
      .filter((p) => p.id !== id)
      .map((p, idx) => ({
        ...p,
        index: String(idx + 1).padStart(2, '0'),
      }));
    onUpdateData({ ...data, projects: remaining });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'carla-portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#FAF8F5] p-6 shadow-2xl md:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#5a0616]/15 pb-4">
              <div>
                <h2 className="font-serif text-3xl text-[#5a0616]">{t.editor.title}</h2>
                <p className="mt-1 text-xs text-[#6B665E]">{t.editor.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-[#5a0616] hover:bg-[#F8EFF1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {(
                [
                  { id: 'add', label: t.editor.tabAddProject },
                  { id: 'profile', label: t.editor.tabProfile },
                  { id: 'export', label: t.editor.tabExport },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    tab === item.id
                      ? 'bg-[#5a0616] text-white'
                      : 'bg-white text-[#5a0616] hover:bg-[#F8EFF1]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {tab === 'add' && (
              <form onSubmit={handleAddProject} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={t.editor.projectTitle}
                    className="rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                  />
                  <select
                    value={newFolder}
                    onChange={(e) => setNewFolder(e.target.value as ProjectFolder)}
                    aria-label={t.editor.projectFolder}
                    className="rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                  >
                    <option value="classe">{t.projects.folderClasse}</option>
                    <option value="extra">{t.projects.folderExtra}</option>
                  </select>
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder={t.editor.projectCategory}
                    className="rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    placeholder={t.editor.projectYear}
                    className="rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  placeholder={t.editor.projectSubject}
                  className="w-full rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                />

                <input
                  type="text"
                  value={newTagline}
                  onChange={(e) => setNewTagline(e.target.value)}
                  placeholder={t.editor.projectTagline}
                  className="w-full rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                />

                <textarea
                  rows={2}
                  value={newChallenge}
                  onChange={(e) => setNewChallenge(e.target.value)}
                  placeholder={t.editor.projectChallenge}
                  className="w-full rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                />

                <textarea
                  rows={2}
                  value={newStrategy}
                  onChange={(e) => setNewStrategy(e.target.value)}
                  placeholder={t.editor.projectStrategy}
                  className="w-full rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                />

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={newCover}
                    onChange={(e) => setNewCover(e.target.value)}
                    placeholder={t.editor.projectCoverUrl}
                    className="flex-1 rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm focus:border-[#5a0616] focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#5a0616] hover:bg-[#F8EFF1]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{t.editor.uploadCover}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, setNewCover)}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5a0616] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#3f040f]"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.editor.addProjectBtn}</span>
                </button>

                <div className="mt-6 border-t border-[#5a0616]/15 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#5a0616]">
                    {t.projects.allProjects} ({data.projects.length})
                  </p>
                  <div className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1">
                    {data.projects.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between rounded-2xl bg-white px-4 py-2.5 text-sm"
                      >
                        <span className="truncate font-medium">
                          {p.index} · {p.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          className="inline-flex items-center gap-1 text-xs text-[#5a0616] hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t.editor.deleteProject}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </form>
            )}

            {tab === 'profile' && (
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="font-mono text-[10px] uppercase text-[#5a0616]">Email</label>
                    <input
                      type="email"
                      value={data.profile.email}
                      onChange={(e) =>
                        onUpdateData({
                          ...data,
                          profile: { ...data.profile, email: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase text-[#5a0616]">
                      Telèfon / WhatsApp
                    </label>
                    <input
                      type="text"
                      value={data.profile.phone}
                      onChange={(e) =>
                        onUpdateData({
                          ...data,
                          profile: { ...data.profile, phone: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase text-[#5a0616]">
                    Fotografia de la Carla (puja una imatge o enganxa URL)
                  </label>
                  <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={data.profile.portraitImage}
                      onChange={(e) =>
                        onUpdateData({
                          ...data,
                          profile: { ...data.profile, portraitImage: e.target.value },
                        })
                      }
                      placeholder="/treballs/carla-portrait.webp"
                      className="flex-1 rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm"
                    />
                    <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#5a0616] hover:bg-[#F8EFF1]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{t.editor.uploadCover}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e, (url) =>
                            onUpdateData({
                              ...data,
                              profile: { ...data.profile, portraitImage: url },
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase text-[#5a0616]">
                    Bio destacada ({lang.toUpperCase()})
                  </label>
                  <textarea
                    rows={3}
                    value={data.profile.manifestoQuote[lang]}
                    onChange={(e) =>
                      onUpdateData({
                        ...data,
                        profile: {
                          ...data.profile,
                          manifestoQuote: {
                            ...data.profile.manifestoQuote,
                            [lang]: e.target.value,
                          },
                        },
                      })
                    }
                    className="mt-1 w-full rounded-2xl border border-[#5a0616]/20 bg-white px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
            )}

            {tab === 'export' && (
              <div className="mt-6 space-y-4">
                <p className="text-sm text-[#6B665E]">{t.editor.saveNotice}</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 rounded-full bg-[#5a0616] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#3f040f]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.editor.exportJsonBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onResetDemo();
                      onClose();
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#5a0616]/25 bg-white px-5 py-2.5 text-xs font-medium text-[#5a0616] hover:bg-[#F8EFF1]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.editor.resetDemoBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
