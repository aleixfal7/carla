import { useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from './data/portfolio';
import { UI_COPY } from './data/translations';
import { Language, PortfolioData, PortfolioProject, ProjectFolder } from './types/portfolio';
import { PageLoader } from './components/PageLoader';
import { Navigation } from './components/Navigation';
import { EditorialArcHero } from './components/EditorialArcHero';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { CvSection } from './components/CvSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { PortfolioEditorModal } from './components/PortfolioEditorModal';

const STORAGE_KEY = 'carla_gasco_portfolio_real_v2';

export function App() {
  const [lang, setLang] = useState<Language>('ca');
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as PortfolioData;
    } catch {
      // Fallback safely to default data
    }
    return DEFAULT_PORTFOLIO_DATA;
  });

  const [activeFolder, setActiveFolder] = useState<'all' | ProjectFolder>('classe');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<'profile' | 'add' | 'export'>('add');
  const [activeSection, setActiveSection] = useState('inici');

  const t = UI_COPY[lang];

  const handleUpdateData = (next: PortfolioData) => {
    setData(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetDemo = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleOpenFolderFromDisc = (target: 'classe' | 'extra' | 'cv') => {
    if (target === 'cv') {
      const cvEl = document.getElementById('cv');
      if (cvEl) cvEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    setActiveFolder(target);
    const projEl = document.getElementById('projectes');
    if (projEl) projEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const sectionIds = ['inici', 'projectes', 'sobre-mi', 'cv', 'habilitats', 'contacte'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171614]">
      <PageLoader name={data.profile.fullName} />

      <Navigation
        lang={lang}
        onChangeLang={setLang}
        t={t}
        shortName={data.profile.shortName}
        projectCount={data.projects.length}
        activeSection={activeSection}
        onOpenEditor={() => {
          setEditorTab('profile');
          setEditorOpen(true);
        }}
      />

      <main>
        <EditorialArcHero
          profile={data.profile}
          lang={lang}
          t={t}
          onOpenFolder={handleOpenFolderFromDisc}
        />

        <ProjectsSection
          projects={data.projects}
          activeFolder={activeFolder}
          onChangeFolder={setActiveFolder}
          lang={lang}
          t={t}
          onSelectProject={setSelectedProject}
          onOpenAddProject={() => {
            setEditorTab('add');
            setEditorOpen(true);
          }}
          onGoToCv={() => handleOpenFolderFromDisc('cv')}
        />

        <AboutSection profile={data.profile} lang={lang} t={t} />

        <CvSection
          profile={data.profile}
          timeline={data.timeline}
          languages={data.languages}
          tools={data.tools}
          lang={lang}
          t={t}
        />

        <SkillsSection
          languages={data.languages}
          tools={data.tools}
          competencies={data.competencies}
          lang={lang}
          t={t}
        />
      </main>

      <ContactSection
        profile={data.profile}
        lang={lang}
        t={t}
        onOpenEditor={() => {
          setEditorTab('profile');
          setEditorOpen(true);
        }}
      />

      <ProjectCaseStudyModal
        project={selectedProject}
        allProjects={data.projects}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <PortfolioEditorModal
        isOpen={editorOpen}
        initialTab={editorTab}
        data={data}
        lang={lang}
        t={t}
        onClose={() => setEditorOpen(false)}
        onUpdateData={handleUpdateData}
        onResetDemo={handleResetDemo}
      />
    </div>
  );
}

export default App;
