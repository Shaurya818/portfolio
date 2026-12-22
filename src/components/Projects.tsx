import { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { ProjectVisual } from './ProjectVisual';

const FILTERS = ['All', 'AI / ML', 'Interactive Web', 'Open Source'] as const;
type FilterValue = (typeof FILTERS)[number];

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<FilterValue>('All');
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.08 });

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <section
      id="work"
      ref={ref}
      className="surface-obsidian hairline-t relative py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Heading + Filter Controls */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              data-visible={inView}
              className="reveal font-display text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-[#EDEFF3]"
            >
              Selected Projects
            </h2>
            <p
              data-visible={inView}
              className="reveal reveal-stagger-1 mt-4 max-w-[54ch] text-base leading-relaxed text-[#A4AAB8]"
            >
              Five projects, each with what I did, what was hard, and where it lives.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#edeff3]/12 bg-[#0d0e12] p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`btn-press rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-[#EDEFF3] text-[#070709]'
                      : 'text-[#A4AAB8] hover:text-[#EDEFF3]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Architectural Case-Study Showcases */}
        <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          {filteredProjects.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={project.id}
                className="project-entry grid grid-cols-1 items-center gap-8 border-t border-[#edeff3]/10 pt-10 lg:grid-cols-12 lg:gap-14 lg:pt-12"
              >
                {/* Visual Frame */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  data-visible={inView}
                  className={`frame-reveal group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[14px] border border-[#edeff3]/10 bg-[#0d0e12] text-left focus-visible:outline-offset-4 lg:col-span-7 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectVisual theme={project.visualTheme} title={project.title} />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[14px] border border-transparent transition-colors duration-300 group-hover:border-[#c8b084]/40"
                    aria-hidden="true"
                  />
                </button>

                {/* Editorial Metadata Column */}
                <div
                  className={`flex flex-col items-start lg:col-span-5 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#A4AAB8]">
                    <span className="font-mono-meta text-[#dfd0b2]">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#EDEFF3]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="link-underline text-left hover:text-[#dfd0b2] transition-colors"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#A4AAB8]">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-meta rounded-full border border-[#edeff3]/10 bg-[#14161b]/70 px-3 py-1 text-[11px] text-[#EDEFF3]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="btn-press inline-flex items-center gap-2 rounded-full border border-[#c8b084]/40 bg-[#c8b084]/10 px-5 py-2.5 text-xs font-medium text-[#dfd0b2] hover:bg-[#c8b084]/20"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-press link-underline inline-flex items-center gap-1.5 text-xs font-medium text-[#EDEFF3] hover:text-[#dfd0b2]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-press link-underline inline-flex items-center gap-2 text-xs font-medium text-[#A4AAB8] hover:text-[#EDEFF3]"
                      >
                        <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Repository</span>
                      </a>
                    )}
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
