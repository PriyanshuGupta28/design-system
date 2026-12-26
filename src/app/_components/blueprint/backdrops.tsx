import type { ReactNode } from "react";

import { DrawPath, FadeIn } from "./primitives";
import { handArrow, handCircle, hatch, Note } from "./hand";
import { Reveal } from "./reveal";

/**
 * Drawings behind the Blueprints and Agents sections: construction marks and
 * margin notes kept to the edges so the content stays clear, drawn on as they
 * scroll in. The hero, Tokens, Library and Loop sections have none on purpose.
 * Decorative: hidden from assistive tech, not shown on small screens.
 */
function Backdrop({ viewBox, children, className }: { viewBox: string; children: ReactNode; className?: string }) {
  return (
    <Reveal aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden text-muted-foreground md:block ${className ?? ""}`}>
      <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" fill="none" focusable="false" className="size-full" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </Reveal>
  );
}

export function BlueprintsBackdrop() {
  return (
    <Backdrop viewBox="0 0 1440 700">
      <DrawPath d="M0 560Q720 330 1440 560" delay={200} opacity={0.3} />
      <DrawPath d="M0 600Q720 370 1440 600" delay={400} opacity={0.18} />
      <DrawPath d={handCircle(1290, 130, 52, 33)} delay={600} opacity={0.5} />
      <DrawPath d="M1262 130h56M1290 102v56" delay={900} opacity={0.5} />
      <FadeIn delay={1300}>
        <Note x={1230} y={240} rotate={5}>
          28 shelves
        </Note>
      </FadeIn>
      <DrawPath d={handArrow([1270, 215], [1200, 330], -35, 34)} delay={1500} opacity={0.6} />
      <DrawPath d={hatch(60, 80, 100, 60, 9, 12)} delay={800} opacity={0.3} />
      <FadeIn delay={1100}>
        <Note x={60} y={190} rotate={-3} size={22}>
          paste, retheme, ship
        </Note>
      </FadeIn>
    </Backdrop>
  );
}

/** Wiring: traces that run in from both edges, mirror images of each other, and end in pads. */
export function AgentsBackdrop() {
  // Drawn for the left edge only; the right side is the same drawing flipped.
  const traces = ["M0 220H150L190 260H340", "M0 300H110L150 340V470H300", "M0 760H200L240 720H380"] as const;
  const pads = [[340, 260], [300, 470], [380, 720]] as const;
  const side = (flip: boolean) => (
    <g transform={flip ? "translate(1440 0) scale(-1 1)" : undefined}>
      {traces.map((d, i) => (
        <DrawPath key={d} d={d} delay={200 + i * 150} opacity={0.4} />
      ))}
      <FadeIn delay={1000}>
        {pads.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="5" className="fill-background" stroke="currentColor" />
            <circle cx={cx} cy={cy} r="1.6" fill="currentColor" stroke="none" />
          </g>
        ))}
      </FadeIn>
    </g>
  );
  return (
    <Backdrop viewBox="0 0 1440 1100">
      {side(false)}
      {side(true)}
      <FadeIn delay={1300}>
        <Note x={60} y={820} rotate={-4}>
          the answers are
        </Note>
        <Note x={60} y={852} rotate={-4}>
          in the files
        </Note>
      </FadeIn>
      <DrawPath d={handArrow([200, 800], [330, 740], 25, 41)} delay={1500} opacity={0.6} />
    </Backdrop>
  );
}
