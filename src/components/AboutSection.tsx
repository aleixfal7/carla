import { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import { Camera } from 'lucide-react';
import { Language, PortfolioProfile } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface AboutSectionProps {
  profile: PortfolioProfile;
  lang: Language;
  t: UITranslations;
}

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

export function AboutSection({ profile, lang, t }: AboutSectionProps) {
  const quoteContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: quoteContainerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = profile.manifestoQuote[lang].split(' ');

  return (
    <section
      id="sobre-mi"
      className="relative border-t border-[#5a0616]/12 bg-[#FAF8F5] py-24 md:py-32 editorial-grain"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
          {t.about.sectionLabel}
        </span>

        {/* Word-by-Word Scroll Reveal Quote in Granate #5a0616 */}
        <div ref={quoteContainerRef} className="mt-8 max-w-5xl">
          <h2 className="font-serif text-3xl leading-[1.18] tracking-tight text-[#5a0616] sm:text-5xl md:text-6xl">
            {words.map((word, idx) => {
              const start = idx / words.length;
              const end = start + 1 / words.length;
              return (
                <ScrollWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          {/* Real Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#5a0616]/20 bg-[#5a0616] p-4 shadow-xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F2EFE9]">
                {profile.portraitImage ? (
                  <img
                    src={profile.portraitImage}
                    alt={profile.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-[#FAF8F5] via-[#EFE8DD] to-[#E2D5C5] p-8 text-center">
                    <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#6B665E]">
                      <span>{profile.city}</span>
                      <span>Blanquerna · URL</span>
                    </div>

                    <div className="my-auto flex flex-col items-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#5a0616]/25 bg-white shadow-sm">
                        <span className="font-serif text-4xl italic text-[#5a0616]">CG</span>
                      </div>
                      <p className="mt-5 font-serif text-2xl text-[#5a0616]">{profile.fullName}</p>
                      <p className="mt-1 max-w-[220px] font-mono text-[11px] text-[#6B665E]">
                        {t.about.portraitPlaceholderHint}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#5a0616]/15 bg-white/80 px-3.5 py-1.5 font-mono text-[10px] text-[#5a0616]">
                      <Camera className="h-3 w-3" />
                      <span>public/treballs/carla-portrait.webp</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[#171614]/85 sm:text-lg">
              {profile.aboutParagraphs[lang].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 border-t border-[#5a0616]/12 pt-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
                {t.about.pillarsTitle}
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.about.pillars.map((pillar, idx) => (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="rounded-2xl border border-[#5a0616]/12 bg-white p-5 transition hover:border-[#5a0616] hover:shadow-md"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#5a0616]">
                      0{idx + 1}
                    </span>
                    <h4 className="mt-1.5 font-serif text-xl font-medium text-[#5a0616]">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6B665E]">{pillar.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
