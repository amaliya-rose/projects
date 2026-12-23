import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 border-t border-[#111827]/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-mono text-xs font-semibold ig-gradient-text inline-block mb-2.5">
            Experience &amp; Internships
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
            Hands-on industry training
          </h2>
        </div>

        <div className="mt-12 relative">
          {/* Vertical gradient timeline line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-4 bottom-4 left-[11px] w-[2px] rounded-full ig-gradient-line-y opacity-80"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <div key={exp.id} className="reveal relative sm:pl-11">
                {/* Gradient timeline milestone node */}
                <span
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-0 top-7 w-6 h-6 rounded-full items-center justify-center bg-white border-2 border-[#E1306C]/40 shadow-sm"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      index === 0 ? 'ig-gradient' : 'bg-[#833AB4]/70'
                    }`}
                  />
                </span>

                <article className="portfolio-card rounded-2xl p-6 sm:p-8 hover:-translate-y-0.5">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#E1306C] mb-1.5">
                        <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAFAFC] border border-[#111827]/10 font-mono text-xs text-[#374151] self-start whitespace-nowrap shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-[#833AB4] shrink-0" aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#4B5563] leading-relaxed max-w-3xl">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-[#374151]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full ig-gradient shrink-0"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.metric && (
                    <div className="mt-6 pt-5 border-t border-[#111827]/[0.08] max-w-md">
                      <div className="flex items-center justify-between text-xs font-mono mb-2">
                        <span className="text-[#4B5563]">{exp.metric.label}</span>
                        <span className="font-semibold ig-gradient-text tabular-nums">
                          {exp.metric.value}
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={exp.metric.label}
                        aria-valuenow={exp.metric.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden"
                      >
                        <div
                          className="h-full rounded-full ig-gradient"
                          style={{ width: `${exp.metric.percent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
