import { useState } from 'react';
import { Brain, Code2, Database, Globe, Layers, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

type FilterGroup = 'all' | SkillCategory['group'];

const FILTER_OPTIONS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & Database' },
  { id: 'ai-tools', label: 'AI & Tools' },
];

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  switch (name) {
    case 'code':
      return <Code2 className="w-5 h-5 text-[#833AB4]" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-[#E1306C]" aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-5 h-5 text-[#F77737]" aria-hidden="true" />;
    case 'database':
      return <Database className="w-5 h-5 text-[#833AB4]" aria-hidden="true" />;
    case 'brain':
      return <Brain className="w-5 h-5 text-[#E1306C]" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="w-5 h-5 text-[#F77737]" aria-hidden="true" />;
  }
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeFilter);

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 border-t border-[#111827]/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold ig-gradient-text inline-block mb-2.5">
              Technical Skills
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
              Core languages, frameworks, and tools
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-[#111827]/10 shadow-sm self-start sm:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'ig-gradient text-white shadow-sm shadow-[#E1306C]/25'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="portfolio-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl ig-gradient-soft border border-[#E1306C]/15 flex items-center justify-center">
                    <CategoryIcon name={category.iconName} />
                  </div>
                  <span className="font-mono text-xs text-[#6B7280] tabular-nums">
                    {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#111827]/[0.07] flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs font-medium text-[#1F2937] px-3 py-1.5 rounded-full bg-[#FAFAFC] border border-[#111827]/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
