import { Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';

export function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-20 lg:py-24 border-t border-[#111827]/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-mono text-xs font-semibold ig-gradient-text inline-block mb-2.5">
            Achievements &amp; Honors
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
            Recognition across competitions
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item) => {
            const isFirst = item.tier === 'first';

            return (
              <article
                key={item.id}
                className="reveal portfolio-card relative rounded-2xl overflow-hidden hover:-translate-y-1"
              >
                {/* Subtle top-border gradient accent */}
                <div
                  aria-hidden="true"
                  className={`h-[3px] w-full ${
                    isFirst
                      ? 'ig-gradient-line-x'
                      : 'bg-gradient-to-r from-[#833AB4]/60 via-[#E1306C]/50 to-[#F77737]/50'
                  }`}
                />

                <div className="p-6 sm:p-7 flex items-start gap-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isFirst
                        ? 'ig-gradient text-white shadow-md shadow-[#E1306C]/20'
                        : 'ig-gradient-soft border border-[#E1306C]/20 text-[#E1306C]'
                    }`}
                  >
                    {isFirst ? (
                      <Trophy className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Award className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono mb-1.5">
                      <span
                        className={`font-semibold ${
                          isFirst ? 'ig-gradient-text' : 'text-[#833AB4]'
                        }`}
                      >
                        {item.rank}
                      </span>
                      <span className="text-gray-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#6B7280]">{item.format}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#111827] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563]">{item.event}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
