import { useEffect, useRef } from 'react';
import { JOURNEY } from '../data/portfolio';
import { useInView, usePrefersReducedMotion } from '../hooks/useInView';

export function Journey() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { ref: revealRef, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  // Scroll-linked vertical hairline indicator written directly to DOM (zero re-renders)
  useEffect(() => {
    if (reducedMotion) {
      if (progressRef.current) progressRef.current.style.transform = 'scaleY(1)';
      return;
    }

    const update = () => {
      const section = sectionRef.current;
      const bar = progressRef.current;
      if (!section || !bar) return;

      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const total = rect.height + viewportH * 0.4;
      const progress = Math.min(Math.max((viewportH * 0.72 - rect.top) / total, 0), 1);
      bar.style.transform = `scaleY(${progress.toFixed(4)})`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="surface-obsidian hairline-t relative py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div ref={revealRef} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2
                data-visible={inView}
                className="reveal font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#EDEFF3]"
              >
                Development Journey
              </h2>
              <p
                data-visible={inView}
                className="reveal reveal-stagger-1 mt-4 max-w-[36ch] text-base leading-relaxed text-[#A4AAB8]"
              >
                Where I’m studying, what I’ve built, and what I’m working on now.
              </p>
            </div>
          </div>

          {/* Right Editorial Timeline */}
          <div className="relative pl-8 sm:pl-12 lg:col-span-8">
            {/* Base & Scroll-Linked Hairline Rail */}
            <div
              className="absolute top-2 bottom-2 left-0 w-px bg-[#edeff3]/12"
              aria-hidden="true"
            />
            <div
              ref={progressRef}
              className="absolute top-2 bottom-2 left-0 w-px origin-top bg-[#c8b084]"
              style={{ transform: 'scaleY(0)' }}
              aria-hidden="true"
            />

            <ol className="space-y-14 sm:space-y-16">
              {JOURNEY.map((entry, idx) => (
                <li
                  key={entry.title}
                  data-visible={inView}
                  className={`reveal reveal-stagger-${Math.min(idx + 1, 4)} relative`}
                >
                  {/* Node marker */}
                  <span
                    className="absolute top-2 -left-8 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border border-[#c8b084]/70 bg-[#070709] sm:-left-12"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c8b084]" />
                  </span>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#A4AAB8]">
                    <span className="font-mono-meta text-[#dfd0b2]">{entry.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.type}</span>
                    {entry.placeholder && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#7f8696]">Editable template</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[#EDEFF3]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#A4AAB8]">{entry.organization}</p>

                  <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#A4AAB8]">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#A4AAB8]/90">
                    {entry.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#edeff3]/40"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
