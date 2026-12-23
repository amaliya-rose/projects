import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { GitHubIcon } from './SocialIcons';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 border-t border-[#111827]/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold ig-gradient-text inline-block mb-2.5">
              Featured Work
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] [text-wrap:balance]">
              Selected software projects
            </h2>
          </div>
          <a
            href="https://github.com/amaliya-rose"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#374151] hover:text-[#111827] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>View GitHub profile</span>
            <ArrowUpRight className="w-4 h-4 text-[#6B7280]" aria-hidden="true" />
          </a>
        </div>

        {/* Extensible grid: featured item spans full width; additional projects flow into 2-column rows */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project) => {
            const isFeatured = Boolean(project.featured);
            return (
              <article
                key={project.id}
                className={`reveal portfolio-card rounded-2xl overflow-hidden hover:-translate-y-0.5 ${
                  isFeatured ? 'lg:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                {/* Project Visual */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className={`group relative overflow-hidden bg-gray-100 text-left cursor-pointer ${
                    isFeatured
                      ? 'lg:col-span-7 min-h-[240px] sm:min-h-[300px] lg:min-h-[360px]'
                      : 'aspect-[16/10] w-full'
                  }`}
                >
                  <ResilientImage
                    src={project.imagePath}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.category}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/50 via-transparent to-transparent"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-[#111827]/10 shadow-md text-xs font-semibold text-[#111827] transition-transform duration-200 group-hover:scale-105">
                    <Maximize2 className="w-3.5 h-3.5 text-[#E1306C]" aria-hidden="true" />
                    <span>View details</span>
                  </span>
                </button>

                {/* Project Copy */}
                <div
                  className={`p-6 sm:p-8 flex flex-col justify-between bg-white ${
                    isFeatured ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280] mb-3">
                      <span className="font-semibold text-[#E1306C]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
                      {project.title}
                    </h3>

                    <p className="mt-3.5 text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[#111827]/[0.08]">
                      <p className="text-xs font-mono text-[#6B7280] mb-2.5">Focus Areas</p>
                      <div className="flex flex-wrap gap-2">
                        {project.techTags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-xs font-medium text-[#1F2937] px-3 py-1 rounded-full bg-[#FAFAFC] border border-[#111827]/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white ig-gradient hover:opacity-92 rounded-full shadow-md shadow-[#E1306C]/20 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Project Overview</span>
                    </button>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#111827] bg-white hover:bg-gray-50 border border-[#111827]/15 rounded-full transition-colors whitespace-nowrap"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    ) : null}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-mono text-[#6B7280]">
                        Demo coming soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Light Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111827]/40 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-pop-in relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#111827]/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-[#111827]/12 text-[#111827] shadow-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] w-full bg-gray-100 overflow-hidden">
              <ResilientImage
                src={selectedProject.imagePath}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                fallbackSubtitle={selectedProject.category}
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280] mb-2">
                <span className="font-semibold text-[#E1306C]">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
              </div>
              <h3 id="project-modal-title" className="text-2xl font-bold text-[#111827]">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {selectedProject.extendedOverview}
              </p>

              <div className="mt-6 pt-5 border-t border-[#111827]/[0.08]">
                <h4 className="text-xs font-mono text-[#6B7280] mb-3">Key Scope</h4>
                <ul className="space-y-2.5">
                  {selectedProject.keyCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#374151]">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full ig-gradient shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#111827]/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs font-medium text-[#1F2937] px-3 py-1 rounded-full bg-[#FAFAFC] border border-[#111827]/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white ig-gradient hover:opacity-92 rounded-full shadow-md shadow-[#E1306C]/20 transition-opacity whitespace-nowrap"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>Open GitHub Profile</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
