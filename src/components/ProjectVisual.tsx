import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  theme: ProjectItem['visualTheme'];
  title: string;
}

export function ProjectVisual({ theme, title }: ProjectVisualProps) {
  if (theme === 'neural') {
    return (
      <div
        className="project-visual-zoom relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0b0f]"
        aria-label={`${title} architectural preview`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 65% 32%, rgba(200,176,132,0.16), transparent 52%), radial-gradient(circle at 25% 78%, rgba(164,170,184,0.09), transparent 50%)',
          }}
        />
        <svg viewBox="0 0 640 400" className="relative h-full w-full" aria-hidden="true">
          {/* Layer guides */}
          <g stroke="rgba(237,239,243,0.08)" strokeWidth="1">
            <line x1="120" y1="60" x2="120" y2="340" />
            <line x1="250" y1="60" x2="250" y2="340" />
            <line x1="390" y1="60" x2="390" y2="340" />
            <line x1="520" y1="60" x2="520" y2="340" />
          </g>
          {/* Signal paths */}
          <g fill="none" strokeWidth="1.2">
            <path d="M120 120 C185 120, 185 95, 250 95" stroke="rgba(237,239,243,0.18)" />
            <path d="M120 120 C185 120, 185 170, 250 170" stroke="rgba(200,176,132,0.45)" />
            <path d="M120 200 C185 200, 185 170, 250 170" stroke="rgba(237,239,243,0.22)" />
            <path d="M120 200 C185 200, 185 245, 250 245" stroke="rgba(237,239,243,0.14)" />
            <path d="M120 280 C185 280, 185 245, 250 245" stroke="rgba(200,176,132,0.34)" />
            <path d="M250 95 C320 95, 320 140, 390 140" stroke="rgba(237,239,243,0.16)" />
            <path d="M250 170 C320 170, 320 140, 390 140" stroke="rgba(200,176,132,0.58)" />
            <path d="M250 170 C320 170, 320 230, 390 230" stroke="rgba(237,239,243,0.2)" />
            <path d="M250 245 C320 245, 320 230, 390 230" stroke="rgba(237,239,243,0.18)" />
            <path d="M250 305 C320 305, 320 230, 390 230" stroke="rgba(237,239,243,0.12)" />
            <path d="M390 140 C455 140, 455 190, 520 190" stroke="rgba(200,176,132,0.68)" />
            <path d="M390 230 C455 230, 455 190, 520 190" stroke="rgba(237,239,243,0.26)" />
            <path d="M390 230 C455 230, 455 270, 520 270" stroke="rgba(237,239,243,0.14)" />
          </g>
          {/* Nodes */}
          <g>
            {[120, 200, 280].map((y) => (
              <circle key={`a-${y}`} cx="120" cy={y} r="5" fill="#15171c" stroke="#A4AAB8" strokeWidth="1.5" />
            ))}
            {[95, 170, 245, 305].map((y, idx) => (
              <circle
                key={`b-${y}`}
                cx="250"
                cy={y}
                r={idx === 1 ? 8 : 5}
                fill={idx === 1 ? '#C8B084' : '#15171c'}
                stroke={idx === 1 ? '#DFD0B2' : '#A4AAB8'}
                strokeWidth="1.5"
              />
            ))}
            {[140, 230].map((y, idx) => (
              <circle
                key={`c-${y}`}
                cx="390"
                cy={y}
                r={idx === 0 ? 9 : 6}
                fill={idx === 0 ? '#1b1e25' : '#15171c'}
                stroke={idx === 0 ? '#C8B084' : '#EDEFF3'}
                strokeWidth="1.8"
              />
            ))}
            <circle cx="520" cy="190" r="11" fill="#C8B084" />
            <circle cx="520" cy="190" r="22" fill="none" stroke="rgba(200,176,132,0.34)" strokeWidth="1" />
            <circle cx="520" cy="270" r="5" fill="#15171c" stroke="#7F8696" strokeWidth="1.5" />
          </g>
          {/* Subtle architectural label */}
          <text x="48" y="362" fill="rgba(164,170,184,0.65)" fontSize="11" fontFamily="JetBrains Mono, monospace">
            EVALUATION PIPELINE · ILLUSTRATION
          </text>
        </svg>
      </div>
    );
  }

  if (theme === 'shader') {
    return (
      <div
        className="project-visual-zoom relative flex h-full w-full items-center justify-center overflow-hidden bg-[#090a0e]"
        aria-label={`${title} procedural surface preview`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(220,225,236,0.12), transparent 46%), radial-gradient(circle at 28% 22%, rgba(200,176,132,0.14), transparent 44%)',
          }}
        />
        <svg viewBox="0 0 640 400" className="relative h-full w-full" aria-hidden="true">
          {/* Concentric topographic field */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const rx = 56 + i * 26;
            const ry = 26 + i * 14;
            const stroke =
              i === 4
                ? 'rgba(200,176,132,0.62)'
                : `rgba(237,239,243,${(0.3 - i * 0.024).toFixed(3)})`;
            return (
              <ellipse
                key={i}
                cx="320"
                cy="196"
                rx={rx}
                ry={ry}
                transform={`rotate(${-18 + i * 4.5} 320 196)`}
                fill="none"
                stroke={stroke}
                strokeWidth={i === 4 ? 1.5 : 1}
              />
            );
          })}
          {/* Meridian arcs */}
          <path
            d="M110 250 Q320 75 530 155"
            fill="none"
            stroke="rgba(200,176,132,0.28)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="320" cy="196" r="32" fill="#0d0e12" stroke="#C8B084" strokeWidth="1.2" />
          <circle cx="320" cy="196" r="10" fill="#DFD0B2" opacity="0.88" />
          <text x="48" y="362" fill="rgba(164,170,184,0.65)" fontSize="11" fontFamily="JetBrains Mono, monospace">
            TOPOLOGY STUDY · ILLUSTRATION
          </text>
        </svg>
      </div>
    );
  }

  if (theme === 'telemetry') {
    return (
      <div
        className="project-visual-zoom relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0b0f]"
        aria-label={`${title} systems preview`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 68%, rgba(164,170,184,0.12), transparent 52%), radial-gradient(circle at 20% 24%, rgba(200,176,132,0.09), transparent 46%)',
          }}
        />
        <svg viewBox="0 0 640 400" className="relative h-full w-full" aria-hidden="true">
          {/* Structured terminal frame */}
          <rect
            x="64"
            y="58"
            width="512"
            height="268"
            rx="10"
            fill="#101217"
            stroke="rgba(237,239,243,0.12)"
            strokeWidth="1"
          />
          <line x1="64" y1="96" x2="576" y2="96" stroke="rgba(237,239,243,0.08)" strokeWidth="1" />
          <circle cx="88" cy="77" r="4" fill="rgba(237,239,243,0.22)" />
          <circle cx="104" cy="77" r="4" fill="rgba(237,239,243,0.15)" />
          <circle cx="120" cy="77" r="4" fill="rgba(200,176,132,0.55)" />

          {/* Scheduler bars representing concurrent lanes */}
          {[
            { y: 132, x: 96, w: 182, c: 'rgba(200,176,132,0.68)' },
            { y: 132, x: 292, w: 120, c: 'rgba(237,239,243,0.22)' },
            { y: 168, x: 140, w: 248, c: 'rgba(237,239,243,0.34)' },
            { y: 168, x: 404, w: 128, c: 'rgba(200,176,132,0.38)' },
            { y: 204, x: 96, w: 94, c: 'rgba(237,239,243,0.18)' },
            { y: 204, x: 204, w: 210, c: 'rgba(237,239,243,0.26)' },
            { y: 240, x: 180, w: 158, c: 'rgba(200,176,132,0.52)' },
            { y: 240, x: 352, w: 180, c: 'rgba(237,239,243,0.18)' },
            { y: 276, x: 96, w: 320, c: 'rgba(237,239,243,0.14)' },
          ].map((bar, idx) => (
            <rect
              key={idx}
              x={bar.x}
              y={bar.y}
              width={bar.w}
              height="16"
              rx="4"
              fill={bar.c}
            />
          ))}
          <text x="64" y="362" fill="rgba(164,170,184,0.65)" fontSize="11" fontFamily="JetBrains Mono, monospace">
            EXECUTION TRACE · ILLUSTRATION
          </text>
        </svg>
      </div>
    );
  }

  if (theme === 'playground') {
    return (
      <div
        className="project-visual-zoom relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0b0f]"
        aria-label={`${title} three-column playground preview`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 24%, rgba(200,176,132,0.16), transparent 52%), radial-gradient(circle at 82% 76%, rgba(164,170,184,0.1), transparent 48%)',
          }}
        />
        <svg viewBox="0 0 640 400" className="relative h-full w-full" aria-hidden="true">
          {/* Outer app frame */}
          <rect
            x="52"
            y="48"
            width="536"
            height="284"
            rx="10"
            fill="#0e1015"
            stroke="rgba(237,239,243,0.13)"
            strokeWidth="1"
          />
          {/* Header bar */}
          <line x1="52" y1="84" x2="588" y2="84" stroke="rgba(237,239,243,0.09)" strokeWidth="1" />
          <rect x="72" y="61" width="94" height="10" rx="5" fill="rgba(237,239,243,0.5)" />
          <rect x="242" y="57" width="156" height="18" rx="5" fill="#171920" stroke="rgba(237,239,243,0.14)" strokeWidth="1" />
          <rect x="254" y="63" width="84" height="6" rx="3" fill="rgba(223,208,178,0.65)" />
          <rect x="478" y="58" width="54" height="16" rx="4" fill="none" stroke="rgba(237,239,243,0.18)" strokeWidth="1" />
          <circle cx="554" cy="66" r="4" fill="#C8B084" />

          {/* Column dividers */}
          <line x1="176" y1="84" x2="176" y2="332" stroke="rgba(237,239,243,0.08)" strokeWidth="1" />
          <line x1="464" y1="84" x2="464" y2="332" stroke="rgba(237,239,243,0.08)" strokeWidth="1" />

          {/* Left controls column */}
          <rect x="70" y="106" width="54" height="6" rx="3" fill="rgba(164,170,184,0.45)" />
          <rect x="70" y="122" width="88" height="20" rx="4" fill="#15171c" stroke="rgba(237,239,243,0.1)" />
          <rect x="70" y="160" width="66" height="6" rx="3" fill="rgba(164,170,184,0.45)" />
          <line x1="70" y1="178" x2="158" y2="178" stroke="rgba(237,239,243,0.16)" strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="178" x2="124" y2="178" stroke="#C8B084" strokeWidth="3" strokeLinecap="round" />
          <circle cx="124" cy="178" r="5" fill="#DFD0B2" />
          <rect x="70" y="204" width="58" height="6" rx="3" fill="rgba(164,170,184,0.4)" />
          <rect x="130" y="199" width="28" height="14" rx="7" fill="rgba(200,176,132,0.3)" stroke="rgba(200,176,132,0.55)" />
          <circle cx="150" cy="206" r="4.5" fill="#DFD0B2" />
          <rect x="70" y="234" width="88" height="18" rx="4" fill="#15171c" stroke="rgba(237,239,243,0.09)" />
          <rect x="70" y="262" width="88" height="18" rx="4" fill="#15171c" stroke="rgba(237,239,243,0.09)" />

          {/* Center streaming chat column */}
          <rect x="274" y="106" width="168" height="32" rx="8" fill="#191c24" stroke="rgba(237,239,243,0.12)" />
          <rect x="288" y="119" width="124" height="6" rx="3" fill="rgba(237,239,243,0.52)" />
          {/* Collapsible request chip */}
          <rect x="332" y="144" width="110" height="14" rx="4" fill="rgba(200,176,132,0.12)" stroke="rgba(200,176,132,0.28)" />
          {/* Assistant reply bubble */}
          <rect x="196" y="172" width="212" height="82" rx="8" fill="#13151b" stroke="rgba(200,176,132,0.26)" />
          <rect x="210" y="185" width="96" height="10" rx="3" fill="rgba(237,239,243,0.09)" />
          <rect x="210" y="205" width="176" height="5" rx="2.5" fill="rgba(237,239,243,0.48)" />
          <rect x="210" y="218" width="154" height="5" rx="2.5" fill="rgba(164,170,184,0.34)" />
          <rect x="210" y="231" width="128" height="5" rx="2.5" fill="rgba(164,170,184,0.26)" />
          {/* Prompt input box */}
          <rect x="196" y="278" width="248" height="36" rx="8" fill="#14161c" stroke="rgba(237,239,243,0.14)" />
          <rect x="212" y="293" width="126" height="5" rx="2.5" fill="rgba(164,170,184,0.32)" />
          <rect x="394" y="286" width="40" height="20" rx="5" fill="#C8B084" />

          {/* Right inspector / sources column */}
          <rect x="482" y="106" width="66" height="6" rx="3" fill="rgba(223,208,178,0.6)" />
          <rect x="482" y="124" width="88" height="44" rx="6" fill="#14161b" stroke="rgba(237,239,243,0.1)" />
          <rect x="492" y="136" width="52" height="5" rx="2.5" fill="rgba(237,239,243,0.4)" />
          <rect x="492" y="149" width="66" height="4" rx="2" fill="rgba(164,170,184,0.28)" />
          <rect x="482" y="180" width="88" height="44" rx="6" fill="#14161b" stroke="rgba(237,239,243,0.1)" />
          <rect x="492" y="192" width="58" height="5" rx="2.5" fill="rgba(237,239,243,0.35)" />
          <rect x="492" y="205" width="62" height="4" rx="2" fill="rgba(164,170,184,0.25)" />
          <rect x="482" y="236" width="88" height="44" rx="6" fill="#14161b" stroke="rgba(200,176,132,0.25)" />
          <rect x="492" y="248" width="44" height="5" rx="2.5" fill="rgba(223,208,178,0.55)" />
          <rect x="492" y="261" width="64" height="4" rx="2" fill="rgba(164,170,184,0.28)" />

          <text x="52" y="362" fill="rgba(164,170,184,0.65)" fontSize="11" fontFamily="JetBrains Mono, monospace">
            THREE-COLUMN PLAYGROUND · ILLUSTRATION
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="project-visual-zoom relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0b0e]"
      aria-label={`${title} workspace preview`}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 36% 42%, rgba(200,176,132,0.14), transparent 50%), radial-gradient(circle at 76% 74%, rgba(237,239,243,0.08), transparent 48%)',
        }}
      />
      <svg viewBox="0 0 640 400" className="relative h-full w-full" aria-hidden="true">
        {/* Connected document graph */}
        <g stroke="rgba(237,239,243,0.16)" strokeWidth="1.2">
          <line x1="176" y1="140" x2="320" y2="196" />
          <line x1="464" y1="132" x2="320" y2="196" />
          <line x1="320" y1="196" x2="210" y2="278" />
          <line x1="320" y1="196" x2="454" y2="270" />
          <line x1="176" y1="140" x2="464" y2="132" stroke="rgba(200,176,132,0.28)" strokeDasharray="4 4" />
        </g>

        {/* Minimal document cards */}
        {[
          { x: 112, y: 102, w: 128, h: 76, active: false },
          { x: 400, y: 94, w: 128, h: 76, active: false },
          { x: 244, y: 154, w: 152, h: 86, active: true },
          { x: 146, y: 244, w: 128, h: 68, active: false },
          { x: 390, y: 236, w: 128, h: 68, active: false },
        ].map((box, i) => (
          <g key={i}>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={box.h}
              rx="8"
              fill={box.active ? '#171920' : '#111318'}
              stroke={box.active ? '#C8B084' : 'rgba(237,239,243,0.14)'}
              strokeWidth={box.active ? 1.5 : 1}
            />
            <rect
              x={box.x + 14}
              y={box.y + 18}
              width={box.w * 0.48}
              height="6"
              rx="3"
              fill={box.active ? '#DFD0B2' : 'rgba(237,239,243,0.42)'}
            />
            <rect
              x={box.x + 14}
              y={box.y + 34}
              width={box.w * 0.72}
              height="4"
              rx="2"
              fill="rgba(164,170,184,0.28)"
            />
            <rect
              x={box.x + 14}
              y={box.y + 46}
              width={box.w * 0.56}
              height="4"
              rx="2"
              fill="rgba(164,170,184,0.2)"
            />
          </g>
        ))}

        <text x="48" y="362" fill="rgba(164,170,184,0.65)" fontSize="11" fontFamily="JetBrains Mono, monospace">
          GRAPH WORKSPACE · ILLUSTRATION
        </text>
      </svg>
    </div>
  );
}
