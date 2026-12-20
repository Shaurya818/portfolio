import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        className="drawer-backdrop absolute inset-0 bg-[#040406]/82 backdrop-blur-md"
        data-open="true"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div
        data-open="true"
        className="modal-panel relative z-10 flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#edeff3]/14 bg-[#0d0e12] shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#edeff3]/10 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A4AAB8]">
            <span className="font-mono-meta text-[#dfd0b2]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="btn-press flex h-9 w-9 items-center justify-center rounded-full border border-[#edeff3]/14 bg-[#15171c] text-[#EDEFF3] hover:border-[#c8b084]/55"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#edeff3]/10">
            <ProjectVisual theme={project.visualTheme} title={project.title} />
          </div>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="case-study-title"
                className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#EDEFF3] sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#A4AAB8]">
                {project.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center gap-2 rounded-full bg-[#EDEFF3] px-5 py-2.5 text-xs font-medium text-[#070709] hover:bg-[#dfd0b2]"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-[#edeff3]/18 bg-[#15171c] px-5 py-2.5 text-xs font-medium text-[#EDEFF3] hover:border-[#c8b084]/55"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#edeff3]/10 pt-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-medium text-[#EDEFF3]">
                My Contribution
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A4AAB8]">
                {project.contribution}
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-medium text-[#EDEFF3]">
                Technologies
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-meta rounded-full border border-[#edeff3]/12 bg-[#14161b] px-3 py-1 text-xs text-[#EDEFF3]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#edeff3]/10 pt-8">
            <h3 className="font-display text-base font-medium text-[#EDEFF3]">
              Technical Challenges
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A4AAB8]">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex gap-3">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8b084]"
                    aria-hidden="true"
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-xl border border-[#c8b084]/25 bg-[#c8b084]/6 px-5 py-4">
            <p className="text-xs leading-relaxed text-[#dfd0b2]">{project.outcomeNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
