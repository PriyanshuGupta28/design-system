/*
 * Small looping illustrations for the "built for agents" cards. Pure SVG and
 * CSS, drawn in currentColor so they follow the theme, hidden from assistive
 * technology (the card text carries the meaning) and still under reduced motion.
 */

const svgProps = {
  viewBox: "0 0 240 140",
  fill: "none",
  "aria-hidden": true,
  focusable: false,
  className: "h-auto w-full max-w-72 text-foreground",
} as const;

const Mono = ({ x, y, children, anchor = "start", opacity = 1 }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end"; opacity?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fillOpacity={opacity} className="fill-foreground font-mono text-[10px]">
    {children}
  </text>
);

/** An agent reads the skill file, then each reference in turn. */
export function SkillVisual() {
  const files = ["SKILL.md", "architecture.md", "tokens.md", "component-anatomy.md"];
  return (
    <svg {...svgProps}>
      {files.map((name, i) => (
        <g key={name}>
          <rect x="16" y={14 + i * 30} width="208" height="24" rx="6" stroke="currentColor" strokeOpacity="0.22" />
          <path d={`M28 ${21 + i * 30}h8l3 3v8h-11z`} stroke="currentColor" strokeOpacity="0.5" strokeLinejoin="round" />
          <Mono x={48} y={30 + i * 30} opacity={i === 0 ? 1 : 0.7}>
            {name}
          </Mono>
        </g>
      ))}
      <rect
        x="16"
        y="14"
        width="208"
        height="24"
        rx="6"
        stroke="currentColor"
        fill="currentColor"
        fillOpacity="0.08"
        className="animate-scan"
      />
    </svg>
  );
}

/** One token flows out to every component that uses it; the fill swaps with the theme. */
export function TokenVisual() {
  const flow = { stroke: "currentColor", strokeOpacity: 0.55, strokeDasharray: "3 5", className: "animate-flow" } as const;
  return (
    <svg {...svgProps}>
      <rect x="12" y="52" width="92" height="36" rx="10" stroke="currentColor" />
      <Mono x={58} y={74} anchor="middle">
        --ds-ink
      </Mono>
      <path d="M104 70C134 70 134 28 162 28" {...flow} />
      <path d="M104 70H162" {...flow} />
      <path d="M104 70C134 70 134 112 162 112" {...flow} />
      <rect x="162" y="14" width="64" height="28" rx="9" stroke="currentColor" className="animate-swap" />
      <rect x="162" y="56" width="64" height="28" rx="14" stroke="currentColor" className="animate-swap" />
      <rect x="162" y="98" width="64" height="28" rx="14" stroke="currentColor" className="animate-swap" />
    </svg>
  );
}

/** Layers stack upward; imports only flow one way. */
export function LayersVisual() {
  const layers = [
    ["patterns", 8],
    ["composites", 56],
    ["primitives", 104],
  ] as const;
  const flow = { stroke: "currentColor", strokeOpacity: 0.7, strokeDasharray: "3 5", className: "animate-flow" } as const;
  return (
    <svg {...svgProps}>
      {layers.map(([name, y]) => (
        <g key={name}>
          <rect x="50" y={y} width="140" height="28" rx="8" stroke="currentColor" strokeOpacity={name === "primitives" ? 1 : 0.6} />
          <Mono x={120} y={y + 18} anchor="middle">
            {name}
          </Mono>
        </g>
      ))}
      <path d="M120 104V84" {...flow} />
      <path d="M115 90l5-6 5 6" stroke="currentColor" strokeOpacity="0.7" />
      <path d="M120 56V36" {...flow} />
      <path d="M115 42l5-6 5 6" stroke="currentColor" strokeOpacity="0.7" />
    </svg>
  );
}

/** Keyboard focus walks across the controls; every one of them takes it. */
export function FocusVisual() {
  const delay = (i: number) => ({ animationDelay: `${i * 1.5}s` });
  return (
    <svg {...svgProps}>
      <rect x="26" y="46" width="28" height="28" rx="8" stroke="currentColor" />
      <path d="M33 60l5 5 9-10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="86" y="46" width="56" height="28" rx="14" stroke="currentColor" />
      <rect x="116" y="51" width="22" height="18" rx="9" fill="currentColor" />
      <rect x="164" y="46" width="52" height="28" rx="9" stroke="currentColor" />
      <rect x="178" y="58" width="24" height="4" rx="2" fill="currentColor" fillOpacity="0.6" />
      {[
        [20, 40, 40, 40, 11],
        [80, 40, 68, 40, 18],
        [158, 40, 64, 40, 13],
      ].map(([x, y, w, h, r], i) => (
        <rect
          key={x}
          x={x}
          y={y}
          width={w}
          height={h}
          rx={r}
          stroke="currentColor"
          strokeWidth="1.5"
          className="animate-focus"
          data-first={i === 0 ? "" : undefined}
          style={delay(i)}
        />
      ))}
      <rect x="92" y="104" width="56" height="24" rx="6" stroke="currentColor" strokeOpacity="0.5" />
      <Mono x={120} y={120} anchor="middle" opacity={0.8}>
        Tab
      </Mono>
    </svg>
  );
}
