import { PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

export function About() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.14 });

  return (
    <section
      id="about"
      ref={ref}
      className="surface-graphite hairline-t relative py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5">
            <h2
              data-visible={inView}
              className="reveal font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#EDEFF3]"
            >
              Curious about systems.
              <br />
              Particular about craft.
            </h2>
            <p
              data-visible={inView}
              className="reveal reveal-stagger-1 mt-6 max-w-[38ch] text-base leading-relaxed text-[#dfd0b2]/90 sm:text-lg"
            >
              {PROFILE.aboutLead}
            </p>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <div className="space-y-6 text-base leading-[1.78] text-[#A4AAB8] sm:text-[17px]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  data-visible={inView}
                  className={`reveal reveal-stagger-${Math.min(index + 1, 4)} max-w-[65ch]`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Hairline-divided Pillars (editorial ledger, not box cards) */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#edeff3]/10 pt-10 md:grid-cols-3 md:gap-8">
          {PROFILE.pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              data-visible={inView}
              className={`reveal reveal-stagger-${index + 2} flex flex-col gap-3`}
            >
              <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#EDEFF3]">
                {pillar.title}
              </h3>
              <p className="max-w-[36ch] text-sm leading-relaxed text-[#A4AAB8]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
