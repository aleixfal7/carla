import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, SlidersHorizontal, X } from 'lucide-react';
import { Language } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface NavigationProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: UITranslations;
  shortName: string;
  projectCount: number;
  onOpenEditor: () => void;
  activeSection: string;
}

export function Navigation({
  lang,
  onChangeLang,
  t,
  shortName,
  projectCount,
  onOpenEditor,
  activeSection,
}: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'inici', num: '00', label: t.nav.home },
    { id: 'projectes', num: String(projectCount).padStart(2, '0'), label: t.nav.projects },
    { id: 'sobre-mi', num: '02', label: t.nav.about },
    { id: 'cv', num: '03', label: t.nav.cv },
    { id: 'habilitats', num: '04', label: t.nav.skills },
    { id: 'contacte', num: '05', label: t.nav.contact },
  ];

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="no-print fixed top-0 left-0 right-0 z-40 px-5 py-4 md:px-10 md:py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <button
            onClick={() => scrollToSection('inici')}
            className="group flex items-center gap-2.5 rounded-full border border-[#5a0616]/15 bg-[#FAF8F5]/90 px-4 py-2 text-left backdrop-blur-md transition hover:bg-white shadow-xs"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#5a0616] transition-transform group-hover:scale-125" />
            <span className="font-serif text-lg font-medium tracking-tight text-[#5a0616]">
              {shortName}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-[#6B665E] sm:inline">
              · Blanquerna
            </span>
          </button>

          <div className="flex items-center gap-2 md:gap-3">
            <div
              role="group"
              aria-label="Language selector"
              className="flex items-center rounded-full border border-[#5a0616]/15 bg-[#FAF8F5]/90 p-1 backdrop-blur-md shadow-xs"
            >
              {(['ca', 'es', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  onClick={() => onChangeLang(code)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-all ${
                    lang === code
                      ? 'bg-[#5a0616] text-[#FAF8F5]'
                      : 'text-[#6B665E] hover:text-[#5a0616]'
                  }`}
                >
                  {code === 'ca' ? 'CAT' : code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollToSection('contacte')}
              className="flex items-center gap-1.5 rounded-full bg-[#5a0616] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition hover:bg-[#3f040f] shadow-sm"
            >
              <span>{t.nav.writeMe}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <div className="no-print fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 w-72 overflow-hidden rounded-3xl border border-[#5a0616]/15 bg-white/95 p-3 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-2 flex items-center justify-between border-b border-[#171614]/8 px-3 pt-1 pb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a0616]">
                  {shortName} · Índex
                </span>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenEditor();
                  }}
                  className="flex items-center gap-1 rounded-full bg-[#F8EFF1] px-2.5 py-1 font-mono text-[10px] text-[#5a0616] transition hover:bg-[#5a0616] hover:text-white"
                  title={t.nav.editMode}
                >
                  <SlidersHorizontal className="h-3 w-3" />
                  <span>{t.nav.editMode}</span>
                </button>
              </div>
              <nav aria-label="Principal" className="flex flex-col gap-0.5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`group flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition ${
                        isActive
                          ? 'bg-[#5a0616] text-[#FAF8F5]'
                          : 'text-[#171614] hover:bg-[#F8EFF1]'
                      }`}
                    >
                      <span className="font-sans text-sm font-medium">{item.label}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          isActive ? 'text-[#FAF8F5]/75' : 'text-[#5a0616]'
                        }`}
                      >
                        {item.num}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-1.5 rounded-full border border-[#5a0616]/15 bg-white/90 p-1.5 shadow-xl backdrop-blur-xl">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-full bg-[#5a0616] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition hover:bg-[#3f040f]"
          >
            {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span>{menuOpen ? t.nav.close : t.nav.menu}</span>
          </button>

          <button
            onClick={() => scrollToSection('projectes')}
            className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#5a0616] transition hover:bg-[#F8EFF1]"
          >
            <span>{t.nav.projects}</span>
            <span className="rounded-full bg-[#5a0616]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#5a0616]">
              {String(projectCount).padStart(2, '0')}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
