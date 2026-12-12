import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PageLoaderProps {
  name: string;
}

export function PageLoader({ name }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 680;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 140);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="no-print fixed inset-0 z-[100] flex flex-col justify-between bg-[#5a0616] px-6 py-8 text-[#FAF8F5] md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] uppercase text-[#FAF8F5]/75">
            <span>Portafoli Acadèmic</span>
            <span>Blanquerna · URL</span>
          </div>

          <div className="my-auto">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-serif text-4xl tracking-tight md:text-6xl"
            >
              {name}
            </motion.p>
            <p className="mt-2 font-sans text-sm text-[#FAF8F5]/75">
              Publicitat, Relacions Públiques i Màrqueting · Blanquerna (URL)
            </p>
          </div>

          <div className="flex items-end justify-between">
            <div className="h-[2px] w-40 overflow-hidden bg-white/20 md:w-64">
              <div
                className="h-full bg-[#FAF8F5] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-3xl font-light tabular-nums md:text-5xl">
              {String(progress).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
