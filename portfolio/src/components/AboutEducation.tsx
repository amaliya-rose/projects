import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { CAREER_INTERESTS, EDUCATION, PROFILE } from '../data/portfolio';

export function AboutEducation() {
  const [selectedInterestId, setSelectedInterestId] = useState<string>(CAREER_INTERESTS[0].id);
  const activeInterest =
    CAREER_INTERESTS.find((interest) => interest.id === selectedInterestId) ??
    CAREER_INTERESTS[0];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 border-t border-[#111827]/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-mono text-xs font-semibold ig-gradient-text inline-block mb-2.5">
            About &amp; Background
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
            Driven by curiosity, grounded in fundamentals
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* About Bio & Interactive Career Interest Pills */}
          <div className="reveal lg:col-span-7 portfolio-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[#111827]">About Me</h3>
              <p className="mt-4 text-[15px] sm:text-base text-[#4B5563] leading-relaxed max-w-[65ch]">
                {PROFILE.aboutBio}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#111827]/[0.08]">
              <p className="text-xs font-mono text-[#6B7280] mb-3.5">
                Career Interests — click to explore focus
              </p>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Career interests">
                {CAREER_INTERESTS.map((interest) => {
                  const isSelected = interest.id === selectedInterestId;
                  return (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => setSelectedInterestId(interest.id)}
                      aria-pressed={isSelected}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap ${
                        isSelected ? 'interest-pill-active' : 'interest-pill'
                      }`}
                    >
                      {interest.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-[#4B5563] leading-relaxed min-h-[2.75rem]">
                <span className="font-semibold text-[#111827]">{activeInterest.label}:</span>{' '}
                {activeInterest.summary}
              </p>
            </div>
          </div>

          {/* Education Card */}
          <div className="reveal lg:col-span-5 portfolio-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl ig-gradient-soft border border-[#E1306C]/15 flex items-center justify-center mb-5">
                <GraduationCap className="w-5 h-5 text-[#E1306C]" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs text-[#6B7280]">Education</p>
              <h3 className="mt-1.5 text-xl font-bold text-[#111827] leading-snug">
                {EDUCATION.degree}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-[#374151] leading-relaxed">
                {EDUCATION.institution}
              </p>
              <p className="mt-1 text-sm text-[#6B7280]">{EDUCATION.university}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#111827]/[0.08] grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-mono text-[#6B7280]">Graduation Year</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                  {EDUCATION.graduationYear}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-[#6B7280]">CGPA</p>
                <p className="mt-1 font-mono text-2xl font-semibold ig-gradient-text tabular-nums inline-block">
                  {EDUCATION.cgpa}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
