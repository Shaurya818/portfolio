import { useState } from 'react';
import { STACK_CATEGORIES } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

export function Stack() {
  const [selectedId, setSelectedId] = useState(STACK_CATEGORIES[0].id);
  const [focusedNode, setFocusedNode] = useState<number>(0);
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.12 });

  const activeCategory =
    STACK_CATEGORIES.find((category) => category.id === selectedId) ?? STACK_CATEGORIES[0];

  const handleCategoryChange = (id: string) => {
    setSelectedId(id);
    setFocusedNode(0);
  };

  return (
    <section
      id="stack"
      ref={ref}
      className="surface-graphite hairline-t relative py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              data-visible={inView}
              className="reveal font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#EDEFF3]"
            >
              Technical Ecosystem
            </h2>
            <p
              data-visible={inView}
              className="reveal reveal-stagger-1 mt-4 max-w-[52ch] text-base leading-relaxed text-[#A4AAB8]"
            >
              Select a group to see what I work with right now, described honestly, with no skill
              bars or percentages.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Technology categories"
            className="flex flex-wrap gap-2"
          >
            {STACK_CATEGORIES.map((category) => {
              const active = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`btn-press rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                    active
                      ? 'border-[#c8b084]/55 bg-[#c8b084]/12 text-[#dfd0b2]'
                      : 'border-[#edeff3]/12 bg-[#0b0c10] text-[#A4AAB8] hover:border-[#edeff3]/28 hover:text-[#EDEFF3]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Constellation Map + Structured Ledger */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Geometric Constellation */}
          <div className="relative overflow-hidden rounded-2xl border border-[#edeff3]/10 bg-[#08090d] p-5 sm:p-6 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between text-xs text-[#7f8696]">
              <span className="font-mono-meta">{activeCategory.label}</span>
              <span>Select a node</span>
            </div>

            <div className="relative aspect-[16/12] w-full">
              <svg
                viewBox="-8 -6 116 112"
                className="h-full w-full"
                role="img"
                aria-label={`${activeCategory.label} relationship constellation`}
              >
                {/* Faint orbital references */}
                <circle
                  cx="50"
                  cy="50"
                  r="34"
                  fill="none"
                  stroke="rgba(237,239,243,0.05)"
                  strokeWidth="0.4"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="18"
                  fill="none"
                  stroke="rgba(237,239,243,0.05)"
                  strokeWidth="0.4"
                />

                {/* Connections */}
                {activeCategory.connections.map(([fromIdx, toIdx]) => {
                  const a = activeCategory.items[fromIdx];
                  const b = activeCategory.items[toIdx];
                  if (!a || !b) return null;
                  const highlighted = fromIdx === focusedNode || toIdx === focusedNode;
                  return (
                    <line
                      key={`${fromIdx}-${toIdx}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={highlighted ? 'rgba(200,176,132,0.7)' : 'rgba(237,239,243,0.14)'}
                      strokeWidth={highlighted ? '0.6' : '0.35'}
                      style={{ transition: 'stroke 220ms ease, stroke-width 220ms ease' }}
                    />
                  );
                })}

                {/* Nodes */}
                {activeCategory.items.map((item, idx) => {
                  const active = idx === focusedNode;
                  return (
                    <g
                      key={item.name}
                      role="button"
                      tabIndex={0}
                      aria-label={`${item.name}: ${item.context}`}
                      onClick={() => setFocusedNode(idx)}
                      onMouseEnter={() => setFocusedNode(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setFocusedNode(idx);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {active && (
                        <circle
                          cx={item.x}
                          cy={item.y}
                          r="6.2"
                          fill="rgba(200,176,132,0.14)"
                          stroke="rgba(200,176,132,0.5)"
                          strokeWidth="0.4"
                        />
                      )}
                      <circle
                        cx={item.x}
                        cy={item.y}
                        r={active ? '3.1' : '2.2'}
                        fill={active ? '#DFD0B2' : '#15171c'}
                        stroke={active ? '#C8B084' : '#A4AAB8'}
                        strokeWidth="0.6"
                      />
                      <text
                        x={item.x}
                        y={item.y + (item.y > 68 ? 8.6 : -6.2)}
                        textAnchor="middle"
                        fill={active ? '#EDEFF3' : '#A4AAB8'}
                        fontSize={active ? '4.1' : '3.6'}
                        fontFamily="Inter, sans-serif"
                        fontWeight={active ? '600' : '400'}
                        paintOrder="stroke"
                        stroke="#08090d"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      >
                        {item.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Hairline Capabilities Ledger */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm leading-relaxed text-[#A4AAB8]">
                {activeCategory.description}
              </p>

              <ul className="mt-6 divide-y divide-[#edeff3]/10 border-y border-[#edeff3]/10">
                {activeCategory.items.map((item, idx) => {
                  const active = idx === focusedNode;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        onClick={() => setFocusedNode(idx)}
                        onMouseEnter={() => setFocusedNode(idx)}
                        className={`flex w-full items-center justify-between gap-4 py-4 px-2 text-left transition-colors duration-200 ${
                          active ? 'bg-[#c8b084]/6' : 'hover:bg-[#edeff3]/[0.025]'
                        }`}
                      >
                        <div>
                          <div
                            className={`font-display text-lg font-medium ${
                              active ? 'text-[#dfd0b2]' : 'text-[#EDEFF3]'
                            }`}
                          >
                            {item.name}
                          </div>
                          <div className="mt-0.5 text-sm text-[#A4AAB8]">{item.context}</div>
                        </div>
                        <span className="font-mono-meta shrink-0 text-xs text-[#7f8696]">
                          {item.role}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
