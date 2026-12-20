import { useState } from 'react';
import { LAB_EXPERIMENTS, type LabExperiment } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

function LabPreview({ visual }: { visual: LabExperiment['visual'] }) {
  if (visual === 'wave') {
    return (
      <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M16 ${126 + (i - 2.5) * 14} C 110 ${56 + i * 16}, 210 ${186 - i * 12}, 310 ${84 + i * 10} S 380 ${120 + i * 6}, 404 ${112 + (i - 2.5) * 10}`}
            fill="none"
            stroke={i === 3 ? '#C8B084' : `rgba(237,239,243,${0.12 + i * 0.05})`}
            strokeWidth={i === 3 ? 1.8 : 1}
          />
        ))}
        <circle cx="210" cy="112" r="4.5" fill="#DFD0B2" />
      </svg>
    );
  }

  if (visual === 'graph') {
    return (
      <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
        <g stroke="rgba(237,239,243,0.1)" strokeWidth="1">
          <line x1="48" y1="180" x2="384" y2="180" />
          <line x1="48" y1="130" x2="384" y2="130" strokeDasharray="3 5" />
          <line x1="48" y1="80" x2="384" y2="80" strokeDasharray="3 5" />
        </g>
        <path
          d="M64 164 L132 136 L200 118 L268 88 L336 66 L372 58"
          fill="none"
          stroke="#C8B084"
          strokeWidth="1.8"
        />
        <path
          d="M64 170 L132 156 L200 148 L268 126 L336 120 L372 108"
          fill="none"
          stroke="rgba(237,239,243,0.34)"
          strokeWidth="1.2"
        />
        {[
          [64, 164],
          [132, 136],
          [200, 118],
          [268, 88],
          [336, 66],
          [372, 58],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={idx === 5 ? 4.5 : 3}
            fill={idx === 5 ? '#DFD0B2' : '#0b0c10'}
            stroke="#C8B084"
            strokeWidth="1.4"
          />
        ))}
        <text x="48" y="34" fill="rgba(164,170,184,0.65)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          ILLUSTRATIVE CURVE SHAPE (NO REAL BENCHMARK DATA)
        </text>
      </svg>
    );
  }

  if (visual === 'physics') {
    return (
      <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
        <rect x="44" y="36" width="150" height="150" rx="8" fill="none" stroke="rgba(237,239,243,0.12)" />
        <line x1="44" y1="186" x2="194" y2="36" stroke="rgba(237,239,243,0.08)" strokeDasharray="3 4" />
        {/* Exact cubic-bezier(0.23, 1, 0.32, 1) curve */}
        <path
          d="M44 186 C 78.5 36, 92 36, 194 36"
          fill="none"
          stroke="#C8B084"
          strokeWidth="2.2"
        />
        <circle cx="44" cy="186" r="4" fill="#EDEFF3" />
        <circle cx="194" cy="36" r="4" fill="#DFD0B2" />
        {/* Motion trail samples */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 236 + i * 22;
          const opacity = 0.16 + i * 0.13;
          return (
            <circle
              key={i}
              cx={x}
              cy={112}
              r={8 - Math.abs(i - 6) * 0.45}
              fill={`rgba(223,208,178,${opacity.toFixed(2)})`}
            />
          );
        })}
        <text x="236" y="152" fill="rgba(164,170,184,0.72)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          cubic-bezier(0.23, 1, 0.32, 1)
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
      {[
        { x: 40, fill: '#070709', label: '#070709' },
        { x: 108, fill: '#0d0e12', label: '#0D0E12' },
        { x: 176, fill: '#15171c', label: '#15171C' },
        { x: 244, fill: '#A4AAB8', label: '#A4AAB8' },
        { x: 312, fill: '#C8B084', label: '#C8B084' },
      ].map((swatch) => (
        <g key={swatch.label}>
          <rect
            x={swatch.x}
            y="58"
            width="56"
            height="86"
            rx="10"
            fill={swatch.fill}
            stroke="rgba(237,239,243,0.16)"
            strokeWidth="1"
          />
          <text
            x={swatch.x + 28}
            y="168"
            textAnchor="middle"
            fill="rgba(164,170,184,0.78)"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {swatch.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Lab() {
  const [selectedId, setSelectedId] = useState<string>(LAB_EXPERIMENTS[0].id);
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 });

  const active =
    LAB_EXPERIMENTS.find((item) => item.id === selectedId) ?? LAB_EXPERIMENTS[0];

  return (
    <section
      id="lab"
      ref={ref}
      className="lab-blueprint-surface hairline-t relative py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <h2
            data-visible={inView}
            className="reveal font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#EDEFF3]"
          >
            Currently Exploring
          </h2>
          <p
            data-visible={inView}
            className="reveal reveal-stagger-1 mt-4 text-base leading-relaxed text-[#A4AAB8]"
          >
            What I&apos;m studying and trying right now, from how a perceptron learns to running a
            coding model on my own machine.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Experiment List */}
          <div className="divide-y divide-[#edeff3]/10 border-y border-[#edeff3]/10 lg:col-span-5">
            {LAB_EXPERIMENTS.map((experiment) => {
              const isSelected = experiment.id === active.id;
              return (
                <button
                  key={experiment.id}
                  type="button"
                  onClick={() => setSelectedId(experiment.id)}
                  aria-pressed={isSelected}
                  className={`btn-press flex w-full flex-col items-start gap-2 px-3 py-5 text-left transition-colors duration-200 ${
                    isSelected ? 'bg-[#c8b084]/8' : 'hover:bg-[#edeff3]/[0.03]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4 text-xs">
                    <span
                      className={`font-mono-meta ${
                        isSelected ? 'text-[#dfd0b2]' : 'text-[#7f8696]'
                      }`}
                    >
                      {experiment.domain}
                    </span>
                    <span className="text-[#7f8696]">{experiment.status}</span>
                  </div>
                  <span
                    className={`font-display text-lg font-medium tracking-[-0.015em] ${
                      isSelected ? 'text-[#EDEFF3]' : 'text-[#A4AAB8]'
                    }`}
                  >
                    {experiment.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Lab Inspector Panel */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#edeff3]/12 bg-[#0d0e12]/90 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#edeff3]/10 px-6 py-3.5 text-xs text-[#7f8696]">
              <span className="font-mono-meta text-[#dfd0b2]">{active.domain}</span>
              <span>{active.status}</span>
            </div>

            <div className="h-52 w-full border-b border-[#edeff3]/10 bg-[#08090d] px-4 py-3 sm:h-60">
              <LabPreview visual={active.visual} />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#EDEFF3]">
                  {active.title}
                </h3>
                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#A4AAB8] sm:text-base">
                  {active.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {active.focusAreas.map((focus) => (
                    <span
                      key={focus}
                      className="font-mono-meta rounded-full border border-[#edeff3]/12 bg-[#14161b] px-3 py-1 text-xs text-[#EDEFF3]/90"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-[#edeff3]/10 pt-4 text-xs leading-relaxed text-[#7f8696]">
                {active.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
