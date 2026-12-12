import { motion } from 'framer-motion';
import { Language, LanguageSkill, SkillGroup } from '../types/portfolio';
import { UITranslations } from '../data/translations';

interface SkillsSectionProps {
  languages: LanguageSkill[];
  tools: SkillGroup;
  competencies: SkillGroup;
  lang: Language;
  t: UITranslations;
}

export function SkillsSection({
  languages,
  tools,
  competencies,
  lang,
  t,
}: SkillsSectionProps) {
  return (
    <section
      id="habilitats"
      className="relative border-t border-[#5a0616]/12 bg-[#FAF8F5] py-24 md:py-32 editorial-grain"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a0616]">
          {t.skills.sectionLabel}
        </span>
        <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#5a0616] sm:text-5xl">
          {t.skills.sectionTitle}
        </h2>

        <div className="mt-14 divide-y divide-[#5a0616]/15 border-y border-[#5a0616]/15">
          {/* 1. Languages */}
          <div className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-serif text-2xl font-medium text-[#5a0616]">
                {t.skills.languagesLabel}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
              {languages.map((item) => (
                <div
                  key={item.language.en}
                  className="rounded-2xl border border-[#5a0616]/12 bg-white p-5"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-xl font-medium text-[#5a0616]">
                      {item.language[lang]}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#5a0616]">
                      {item.level[lang]}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B665E]">{item.note[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Tools */}
          <div className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-serif text-2xl font-medium text-[#5a0616]">
                {tools.title[lang]}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {tools.items.map((tool, idx) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="group rounded-2xl border border-[#5a0616]/12 bg-white p-5 transition hover:border-[#5a0616] hover:shadow-md"
                >
                  <p className="font-semibold text-[#5a0616]">{tool.name}</p>
                  <p className="mt-1 text-sm text-[#6B665E]">{tool.detail[lang]}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3. Competencies */}
          <div className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-serif text-2xl font-medium text-[#5a0616]">
                {competencies.title[lang]}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {competencies.items.map((comp, idx) => (
                <motion.div
                  key={comp.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="rounded-2xl border border-[#5a0616]/12 bg-white p-5"
                >
                  <p className="font-semibold text-[#5a0616]">{comp.name}</p>
                  <p className="mt-1 text-sm text-[#6B665E]">{comp.detail[lang]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
