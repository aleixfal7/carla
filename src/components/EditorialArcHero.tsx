import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, FolderOpen, Sparkles } from 'lucide-react';
import { DiscFolderCard, Language, PortfolioProfile, ProjectFolder } from '../types/portfolio';
import { UITranslations } from '../data/translations';
import { DISC_FOLDERS } from '../data/portfolio';

interface EditorialArcHeroProps {
  profile: PortfolioProfile;
  lang: Language;
  t: UITranslations;
  onOpenFolder: (target: 'classe' | 'extra' | 'cv') => void;
}

/**
 * Interactive Radial Disc showcasing the 3 main portfolio folders:
 * - Treballs de Classe (08)
 * - Treballs Extra (05)
 * - Currículum Vitae
 * Clicking any folder expands it briefly and navigates smoothly to that section.
 */
export function EditorialArcHero({
  profile,
  lang,
  t,
  onOpenFolder,
}: EditorialArcHeroProps) {
  // 6 slots cycling the 3 folders so the semicircular wheel stays full & balanced
  const slots = useMemo(() => {
    return Array.from({ length: 6 }, (_, idx) => ({
      slotIndex: idx,
      folder: DISC_FOLDERS[idx % DISC_FOLDERS.length],
    }));
  }, []);

  const [virtualIndex, setVirtualIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [zoomingFolder, setZoomingFolder] = useState<DiscFolderCard | null>(null);
  const dragStartY = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const angleStep = 30;
  const targetRotation = useMotionValue(0);
  const smoothRotation = useSpring(targetRotation, {
    stiffness: 140,
    damping: 22,
    mass: 0.8,
  });

  const [currentAngle, setCurrentAngle] = useState(0);

  useEffect(() => {
    const unsubscribe = smoothRotation.on('change', (latest) => {
      setCurrentAngle(latest);
    });
    return unsubscribe;
  }, [smoothRotation]);

  useEffect(() => {
    targetRotation.set(-virtualIndex * angleStep);
  }, [virtualIndex, angleStep, targetRotation]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlotIdx = useMemo(() => {
    return ((virtualIndex % slots.length) + slots.length) % slots.length;
  }, [virtualIndex, slots.length]);

  const activeFolder = slots[activeSlotIdx]?.folder ?? DISC_FOLDERS[0];

  const triggerFolderOpen = (folder: DiscFolderCard) => {
    setIsPaused(true);
    setZoomingFolder(folder);
    setTimeout(() => {
      setZoomingFolder(null);
      onOpenFolder(folder.id as ProjectFolder | 'cv');
    }, 340);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (Math.abs(e.deltaY) < 12) return;
    if (now - wheelLockRef.current < 160) return;
    wheelLockRef.current = now;
    setIsPaused(true);
    setVirtualIndex((prev) => prev + (e.deltaY > 0 ? 1 : -1));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartY.current = e.clientY;
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const diff = dragStartY.current - e.clientY;
    if (Math.abs(diff) > 28) {
      setVirtualIndex((prev) => prev + (diff > 0 ? 1 : -1));
    }
    dragStartY.current = null;
  };

  const radius = 365;

  return (
    <section
      id="inici"
      className="relative min-h-screen overflow-hidden bg-[#FAF8F5] pt-24 pb-20 md:pt-24 md:pb-12 editorial-grain"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#5a0616]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[5%] h-[420px] w-[420px] rounded-full bg-[#5a0616]/6 blur-3xl"
      />

      {/* Expanding folder transition pulse */}
      <AnimatePresence>
        {zoomingFolder && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1.04 }}
            exit={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#5a0616]/20 backdrop-blur-xs"
          >
            <div className="w-[340px] overflow-hidden rounded-3xl border-2 border-[#5a0616] bg-white shadow-2xl">
              <img
                src={zoomingFolder.coverImage}
                alt={zoomingFolder.title[lang]}
                className="w-full object-cover"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 md:px-10 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN: Semicircular Rotating Disc with 3 Folder Covers */}
        <div
          className="relative order-2 flex h-[430px] items-center justify-center select-none sm:h-[500px] lg:order-1 lg:col-span-6 lg:h-[620px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -left-[255px] hidden h-[740px] w-[740px] -translate-y-1/2 rounded-full border border-dashed border-[#5a0616]/20 lg:block"
          />

          {/* Desktop Circular Wheel */}
          <div className="relative hidden h-full w-full lg:block">
            {slots.map(({ slotIndex, folder }) => {
              const totalAngle = slots.length * angleStep;
              let relAngle = (slotIndex * angleStep + currentAngle) % totalAngle;
              if (relAngle > totalAngle / 2) relAngle -= totalAngle;
              if (relAngle < -totalAngle / 2) relAngle += totalAngle;

              const isVisible = Math.abs(relAngle) <= 95;
              const rad = (relAngle * Math.PI) / 180;
              const centerX = -155;
              const centerY = 310;
              const x = centerX + radius * Math.cos(rad);
              const y = centerY + radius * Math.sin(rad);

              const distFactor = Math.min(1, Math.abs(relAngle) / 70);
              const scale = 1.06 - distFactor * 0.24;
              const opacity = isVisible ? 1 - distFactor * 0.42 : 0;
              const zIndex = Math.round(50 - Math.abs(relAngle));
              const isFocused = Math.abs(relAngle) < angleStep * 0.45;

              return (
                <button
                  key={`${slotIndex}-${folder.id}`}
                  type="button"
                  onClick={() => triggerFolderOpen(folder)}
                  style={{
                    transform: `translate3d(${x}px, ${y - 108}px, 0) rotate(${relAngle * 0.85}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className={`group absolute left-0 top-0 h-[220px] w-[315px] origin-center overflow-hidden rounded-2xl border bg-white text-left shadow-xl transition-all duration-300 hover:scale-[1.03] ${
                    isFocused
                      ? 'border-[#5a0616] ring-4 ring-[#5a0616]/15 shadow-2xl'
                      : 'border-[#5a0616]/20 hover:border-[#5a0616]'
                  }`}
                >
                  <img
                    src={folder.coverImage}
                    alt={folder.title[lang]}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    draggable={false}
                  />
                  <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#5a0616] shadow-sm">
                    <FolderOpen className="h-3 w-3" />
                    <span>{folder.index}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile / Tablet Curved Swipe Deck */}
          <div className="relative flex w-full flex-col items-center lg:hidden">
            <div className="relative h-[300px] w-full max-w-[360px]">
              {DISC_FOLDERS.map((folder, idx) => {
                const offset = idx - (activeSlotIdx % DISC_FOLDERS.length);
                const normalizedOffset =
                  offset > DISC_FOLDERS.length / 2
                    ? offset - DISC_FOLDERS.length
                    : offset < -DISC_FOLDERS.length / 2
                      ? offset + DISC_FOLDERS.length
                      : offset;
                const absOff = Math.abs(normalizedOffset);

                return (
                  <motion.div
                    key={folder.id}
                    animate={{
                      x: normalizedOffset * 36,
                      y: absOff * 16,
                      rotate: normalizedOffset * 6,
                      scale: 1 - absOff * 0.08,
                      opacity: absOff > 2 ? 0 : 1 - absOff * 0.25,
                      zIndex: 30 - absOff,
                    }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                    onClick={() => triggerFolderOpen(folder)}
                    className="absolute inset-0 cursor-pointer overflow-hidden rounded-3xl border-2 border-[#5a0616]/30 bg-white shadow-2xl"
                  >
                    <img
                      src={folder.coverImage}
                      alt={folder.title[lang]}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Disc Controls */}
          <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#5a0616]/15 bg-white/95 px-3 py-1.5 backdrop-blur-md shadow-sm lg:left-6 lg:translate-x-0">
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                setVirtualIndex((prev) => prev - 1);
              }}
              aria-label={t.hero.previous}
              className="rounded-full p-1.5 text-[#5a0616] transition hover:bg-[#F8EFF1]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#5a0616]">
              {t.hero.arcHint}
            </span>
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                setVirtualIndex((prev) => prev + 1);
              }}
              aria-label={t.hero.next}
              className="rounded-full p-1.5 text-[#5a0616] transition hover:bg-[#F8EFF1]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Granate Editorial Titles + Active Folder Preview */}
        <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-6 lg:pl-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5a0616]/25 bg-[#5a0616]/8 px-3.5 py-1.5 text-xs font-semibold text-[#5a0616]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{profile.availability.badge[lang]}</span>
            </div>

            <h1 className="mt-6 font-serif text-5xl leading-[0.98] tracking-tight text-[#5a0616] sm:text-6xl xl:text-7xl">
              {profile.heroTitleStart[lang]}{' '}
              <span className="italic text-[#5a0616]">{profile.heroTitleItalic[lang]}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4F4A44] sm:text-lg">
              {profile.heroSubtitle[lang]}
            </p>

            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[#5a0616]">
              {profile.fullName} — {profile.degree[lang]}
            </p>

            {/* Quick Folder Jump Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {DISC_FOLDERS.map((folder) => (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => triggerFolderOpen(folder)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#5a0616]/25 bg-white px-4 py-2 text-xs font-semibold text-[#5a0616] transition hover:bg-[#5a0616] hover:text-white shadow-xs"
                >
                  <FolderOpen className="h-3.5 w-3.5" />
                  <span>{folder.title[lang]}</span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#projectes"
                className="group inline-flex items-center gap-2 rounded-full bg-[#5a0616] px-6 py-3 text-sm font-medium text-[#FAF8F5] transition hover:bg-[#3f040f]"
              >
                <span>{t.hero.exploreProjects}</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="#sobre-mi"
                className="inline-flex items-center gap-2 rounded-full border border-[#5a0616]/25 bg-white px-6 py-3 text-sm font-medium text-[#5a0616] transition hover:bg-[#F8EFF1]"
              >
                <span>{t.hero.aboutMe}</span>
              </a>
            </div>
          </motion.div>

          {/* Active Folder Preview Card synchronized with the Disc */}
          <div className="mt-8 rounded-3xl border border-[#5a0616]/15 bg-white/95 p-5 shadow-lg backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-[#5a0616]/10 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5a0616]">
                {t.hero.activeFolder} · {activeFolder.index} / 03
              </span>
              <span className="rounded-full bg-[#F8EFF1] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#5a0616]">
                {activeFolder.subtitle[lang]}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFolder.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#8A1C30]">
                    {activeFolder.badge[lang]}
                  </p>
                  <h2 className="mt-0.5 font-serif text-2xl font-medium text-[#5a0616]">
                    {activeFolder.title[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-[#6B665E]">{activeFolder.description[lang]}</p>
                </div>

                <button
                  type="button"
                  onClick={() => triggerFolderOpen(activeFolder)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#5a0616] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3f040f]"
                >
                  <span>{t.hero.openFolder}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
