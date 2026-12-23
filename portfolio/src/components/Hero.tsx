import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { HERO_MEDIA, HERO_METRICS, PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const [socialOpen, setSocialOpen] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!socialOpen) {
      return;
    }

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setSocialOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSocialOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [socialOpen]);

  const floatingSocials = [
    {
      id: 'instagram',
      tooltip: 'Instagram',
      ariaLabel: 'Open Instagram profile',
      href: PROFILE.socials.instagram,
      icon: <InstagramIcon className="w-5 h-5" />,
      // Outer left sits slightly lower to form a graceful curved arc
      arcOffsetClass: 'translate-y-4 sm:translate-y-5',
      delayMs: 0,
    },
    {
      id: 'linkedin',
      tooltip: 'LinkedIn',
      ariaLabel: 'Open LinkedIn profile',
      href: PROFILE.socials.linkedin,
      icon: <LinkedInIcon className="w-5 h-5" />,
      arcOffsetClass: 'translate-y-0',
      delayMs: 55,
    },
    {
      id: 'github',
      tooltip: 'GitHub',
      ariaLabel: 'Open GitHub profile',
      href: PROFILE.socials.github,
      icon: <GitHubIcon className="w-5 h-5" />,
      arcOffsetClass: 'translate-y-0',
      delayMs: 110,
    },
    {
      id: 'email',
      tooltip: PROFILE.email,
      ariaLabel: `Send email to ${PROFILE.email}`,
      href: `mailto:${PROFILE.email}`,
      icon: <Mail className="w-5 h-5" aria-hidden="true" />,
      // Outer right mirrors outer left for balanced curved arc
      arcOffsetClass: 'translate-y-4 sm:translate-y-5',
      delayMs: 165,
    },
  ];

  return (
    <section
      id="top"
      className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
    >
      {/* Tasteful soft aura gradient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#833AB4]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -right-28 w-[460px] h-[460px] rounded-full bg-[#F77737]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[380px] h-[300px] rounded-full bg-[#E1306C]/8 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2.5 self-start px-4 py-1.5 rounded-full bg-white border border-[#111827]/10 shadow-sm mb-6">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="status-dot-pulse absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span className="font-mono text-xs font-medium text-[#374151]">
                {PROFILE.statusText}
              </span>
            </div>

            <h1 className="text-[clamp(2.4rem,5vw,4rem)] font-extrabold tracking-tight leading-[1.08] text-[#111827] [text-wrap:balance]">
              Hi, I&apos;m{' '}
              <span className="ig-gradient-text whitespace-nowrap">{PROFILE.name}</span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-medium text-[#374151] leading-snug">
              <span className="font-semibold text-[#111827]">{PROFILE.role}</span>
              <span className="mx-2.5 text-gray-300" aria-hidden="true">
                |
              </span>
              <span>{PROFILE.degreeShort}</span>
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-[#4B5563] font-mono">
              <MapPin className="w-4 h-4 text-[#E1306C] shrink-0" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>

            <p className="mt-6 text-base text-[#4B5563] leading-relaxed max-w-xl">
              {PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white ig-gradient hover:opacity-93 rounded-full shadow-lg shadow-[#E1306C]/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#111827] bg-white hover:bg-gray-50 border border-[#111827]/15 hover:border-[#E1306C]/40 rounded-full shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Interactive Profile Photo with Floating Light-Pink Social Arc */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center pt-16 sm:pt-20 lg:pt-12">
            <div ref={widgetRef} className="relative flex flex-col items-center">
              {/* Floating curved arc of 4 light-pink social buttons directly above photo */}
              <div
                aria-label="Quick social links"
                className={`absolute -top-[4.75rem] sm:-top-[5.25rem] left-1/2 -translate-x-1/2 z-20 flex items-end justify-center gap-3.5 sm:gap-4 ${
                  socialOpen ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                {floatingSocials.map((social) => (
                  <div key={social.id} className={social.arcOffsetClass}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      tabIndex={socialOpen ? 0 : -1}
                      style={{
                        transitionDelay: socialOpen ? `${social.delayMs}ms` : '0ms',
                      }}
                      className={`social-arc-btn group/icon relative w-12 h-12 sm:w-[3.25rem] sm:h-[3.25rem] rounded-full flex items-center justify-center hover:-translate-y-1.5 ${
                        socialOpen
                          ? 'opacity-100 scale-100 translate-y-0'
                          : 'opacity-0 scale-50 translate-y-8'
                      }`}
                    >
                      {social.icon}

                      {/* Subtle hover tooltip */}
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#111827] text-white text-[11px] font-mono font-medium whitespace-nowrap opacity-0 translate-y-1 group-hover/icon:opacity-100 group-hover/icon:translate-y-0 group-focus-visible/icon:opacity-100 transition-all duration-150 shadow-md"
                      >
                        {social.tooltip}
                      </span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Clickable Profile Photo */}
              <button
                type="button"
                onClick={() => setSocialOpen((prev) => !prev)}
                aria-expanded={socialOpen}
                aria-label={
                  socialOpen
                    ? 'Hide floating social links above photo'
                    : "Click Amaliya Rose's photo to reveal social links"
                }
                className="group relative z-10 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E1306C]/40 cursor-pointer"
              >
                {/* Soft outer aura glow */}
                <span
                  aria-hidden="true"
                  className={`absolute -inset-4 rounded-full ig-gradient blur-2xl transition-opacity duration-300 ${
                    socialOpen ? 'opacity-35' : 'opacity-20 group-hover:opacity-35'
                  }`}
                />

                {/* Thick animated rotating gradient ring */}
                <span className="relative p-[6px] sm:p-[7px] rounded-full shadow-2xl shadow-[#E1306C]/20 transition-transform duration-300 ease-out group-hover:scale-[1.03] overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="profile-ring-spinner absolute inset-0 rounded-full"
                  />

                  {/* Crisp white inner ring gap */}
                  <span className="relative block p-[5px] sm:p-[6px] bg-white rounded-full">
                    <span className="relative block w-56 h-56 sm:w-68 sm:h-68 lg:w-72 lg:h-72 rounded-full overflow-hidden bg-gray-100">
                      <ResilientImage
                        src={HERO_MEDIA.profilePhotoPath}
                        alt={HERO_MEDIA.profilePhotoAlt}
                        fallbackTitle={PROFILE.name}
                        fallbackVariant="avatar"
                        loading="eager"
                        className="w-full h-full object-cover object-[52%_24%] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    </span>
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSocialOpen((prev) => !prev)}
                className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#111827]/10 hover:border-[#F9A8D4] hover:bg-[#FCE7F3]/50 shadow-sm text-xs font-mono font-medium text-[#4B5563] hover:text-[#BE185D] transition-all cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full ig-gradient" aria-hidden="true" />
                <span>{socialOpen ? 'Click photo to hide' : 'Click photo to connect'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-width verified metrics strip */}
        <div className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="portfolio-card rounded-2xl p-5 sm:p-6 text-left">
              <p className="font-mono text-2xl sm:text-3xl font-semibold ig-gradient-text tabular-nums tracking-tight inline-block">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
