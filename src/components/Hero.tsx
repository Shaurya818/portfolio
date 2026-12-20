import { useRef } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroSculpture } from './HeroSculpture';
import { usePrefersReducedMotion } from '../hooks/useInView';

export function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const primaryBtnRef = useRef<HTMLAnchorElement | null>(null);

  // Subtle magnetic pull driven directly on the DOM ref (zero React re-renders)
  const handleMagneticMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const el = primaryBtnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const handleMagneticLeave = () => {
    const el = primaryBtnRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <section
      id="top"
      className="surface-obsidian relative flex min-h-[100svh] items-center overflow-x-clip pt-24 pb-16 sm:pt-28 lg:py-0"
    >
      {/* Subtle architectural vignette framing the 3D centerpiece */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(200, 176, 132, 0.08), transparent 40%), radial-gradient(circle at 20% 85%, rgba(237, 239, 243, 0.03), transparent 46%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Editorial Typography Column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <div className="hero-enter mb-6 flex items-center gap-3 text-sm text-[#A4AAB8]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#c8b084]"
              aria-hidden="true"
            />
            <span>{PROFILE.role}</span>
          </div>

          <h1 className="hero-enter hero-enter-d1 font-display text-[clamp(2.55rem,5.7vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-[#EDEFF3]">
            {PROFILE.headlineLine1}
            <br />
            <span className="text-[#dfd0b2]">{PROFILE.headlineLine2}</span>
            <br />
            {PROFILE.headlineLine3}
          </h1>

          <p className="hero-enter hero-enter-d2 mt-7 max-w-[54ch] text-base leading-relaxed text-[#A4AAB8] sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          <div className="hero-enter hero-enter-d3 mt-9 flex flex-wrap items-center gap-4">
            <a
              ref={primaryBtnRef}
              href="#work"
              onPointerMove={handleMagneticMove}
              onPointerLeave={handleMagneticLeave}
              className="btn-press inline-flex items-center gap-2.5 rounded-full bg-[#EDEFF3] px-6 py-3.5 text-sm font-medium text-[#070709] hover:bg-[#dfd0b2]"
            >
              <span>View Selected Work</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
            </a>

            <a
              href="#contact"
              className="btn-press inline-flex items-center gap-2 rounded-full border border-[#edeff3]/18 bg-[#14161b]/55 px-6 py-3.5 text-sm font-medium text-[#EDEFF3] hover:border-[#c8b084]/55 hover:text-[#dfd0b2]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="hero-enter hero-enter-d4 mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#edeff3]/10 pt-5 text-xs text-[#A4AAB8]">
            <span>{PROFILE.availability}</span>
            <span className="font-mono-meta text-[#7f8696]">{PROFILE.location}</span>
          </div>
        </div>

        {/* Right 3D Architectural Sculpture Centerpiece */}
        <div className="order-1 relative mx-auto h-[340px] w-full max-w-[520px] sm:h-[440px] lg:order-2 lg:col-span-5 lg:h-[680px] lg:max-w-none">
          <HeroSculpture reducedMotion={reducedMotion} />
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-[#A4AAB8] transition-colors hover:text-[#EDEFF3] lg:flex"
      >
        <span className="text-[11px] tracking-[0.14em] uppercase text-[#7f8696] group-hover:text-[#A4AAB8]">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-[#edeff3]/15" aria-hidden="true">
          <span className="scroll-tick block h-4 w-px bg-[#c8b084]" />
        </span>
      </a>
    </section>
  );
}
