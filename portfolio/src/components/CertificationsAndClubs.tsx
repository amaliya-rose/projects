import { BadgeCheck, Compass, Cpu, Users } from 'lucide-react';
import { CERTIFICATION, CLUBS, HERO_MEDIA } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

function getClubIcon(id: string) {
  switch (id) {
    case 'drone-club':
      return <Compass className="w-4 h-4 text-[#833AB4]" aria-hidden="true" />;
    case 'csi-club':
      return <Cpu className="w-4 h-4 text-[#E1306C]" aria-hidden="true" />;
    default:
      return <Users className="w-4 h-4 text-[#F77737]" aria-hidden="true" />;
  }
}

export function CertificationsAndClubs() {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#111827]/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-mono text-xs font-semibold ig-gradient-text inline-block mb-2.5">
            Certifications &amp; Campus Life
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
            Credentials and extracurricular involvement
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Certification Card */}
          <article className="reveal lg:col-span-6 portfolio-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-0.5">
            <div className="relative aspect-[16/8] w-full bg-[#0B0F19] overflow-hidden">
              <ResilientImage
                src={HERO_MEDIA.certificationPath}
                alt={HERO_MEDIA.certificationAlt}
                fallbackTitle="AI & Data Science"
                fallbackSubtitle="CapeStart Certificate"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/45 via-transparent to-transparent"
              />
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E1306C] mb-2.5">
                  <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Internship Credential</span>
                </div>
                <h3 className="text-xl font-bold text-[#111827] leading-snug">
                  {CERTIFICATION.title}
                </h3>
                <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                  {CERTIFICATION.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#111827]/[0.08] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#6B7280]">
                <span className="font-medium text-[#111827]">{CERTIFICATION.issuer}</span>
                <span aria-hidden="true">·</span>
                <span>{CERTIFICATION.period}</span>
              </div>
            </div>
          </article>

          {/* Club Memberships */}
          <div className="reveal lg:col-span-6 portfolio-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-0.5">
            <div>
              <p className="font-mono text-xs text-[#6B7280] mb-2">Club Memberships</p>
              <h3 className="text-xl font-bold text-[#111827]">
                Extracurricular Activities
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">
                Active participation across technical, innovation, and cultural communities at college.
              </p>

              <div className="mt-6 divide-y divide-[#111827]/[0.07]">
                {CLUBS.map((club) => (
                  <div key={club.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl ig-gradient-soft border border-[#E1306C]/15 flex items-center justify-center shrink-0 mt-0.5">
                      {getClubIcon(club.id)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-sm">
                        <span className="font-bold text-[#111827]">{club.name}</span>
                        <span className="text-gray-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-xs text-[#6B7280]">{club.role}</span>
                      </div>
                      <p className="mt-1 text-sm text-[#4B5563] leading-relaxed">
                        {club.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
