import type { ReactNode } from "react";

import { DrawPath, FadeIn } from "./primitives";
import { handArrow, handCircle, handLine, hatch, Note, ticks } from "./hand";
import { Reveal } from "./reveal";

/**
 * Drawings behind the landing sections. Each is a sheet of construction
 * marks, instruments and margin notes in the same line language as the hero,
 * kept to the edges so the content stays clear, drawn on as it scrolls in.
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

/** A pencil lying at an angle, with its point toward the drawing. */
function Pencil({ x, y, rotate, delay = 0 }: { x: number; y: number; rotate: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <DrawPath d="M0 0H190V18H0Z" delay={delay} opacity={0.8} />
      <DrawPath d="M0 0L-34 9L0 18" delay={delay + 200} opacity={0.8} />
      <DrawPath d="M-18 4.5L-34 9L-18 13.5" delay={delay + 300} opacity={0.5} />
      <DrawPath d="M150 0V18M158 0V18" delay={delay + 350} opacity={0.5} />
      <DrawPath d="M190 0Q204 9 190 18" delay={delay + 400} opacity={0.8} />
      <FadeIn delay={delay + 500}>
        <path d="M-34 9L-22 9" stroke="currentColor" strokeWidth="2.4" />
      </FadeIn>
    </g>
  );
}

/** A set-square: a right triangle with a smaller one cut out of it and a ruled edge. */
function SetSquare({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <DrawPath d={handLine(0, 0, 0, 230, 11, 1.5) + handLine(0, 230, 190, 230, 12, 1.5) + handLine(190, 230, 0, 0, 13, 1.5)} delay={delay} opacity={0.8} />
      <DrawPath d="M38 110L38 192H120Z" delay={delay + 300} opacity={0.5} />
      <DrawPath d={ticks(0, 230, 19, 10, 12, 6, 5, "up")} delay={delay + 500} opacity={0.5} />
      <FadeIn delay={delay + 700}>
        <circle cx="64" cy="176" r="3" fill="currentColor" stroke="none" />
      </FadeIn>
    </g>
  );
}

/** Quarter arcs struck from a corner, with the radius line and its tick marks. */
function Arcs({ cx, cy, radii, delay = 0 }: { cx: number; cy: number; radii: readonly number[]; delay?: number }) {
  return (
    <g>
      {radii.map((r, i) => (
        <DrawPath key={r} d={`M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx + r} ${cy}`} delay={delay + i * 200} opacity={0.5 - i * 0.1} />
      ))}
      <DrawPath d={handLine(cx, cy, cx + radii[0] * 0.75, cy - radii[0] * 0.66, 5)} delay={delay + 500} opacity={0.8} />
      <FadeIn delay={delay + 900}>
        <circle cx={cx} cy={cy} r="3" fill="currentColor" stroke="none" />
      </FadeIn>
    </g>
  );
}

/** A protractor: a half disc with a tick every few degrees. */
function Protractor({ x, y, r, delay = 0 }: { x: number; y: number; r: number; delay?: number }) {
  const marks: string[] = [];
  for (let deg = 0; deg <= 180; deg += 5) {
    const a = (Math.PI * deg) / 180;
    const len = deg % 30 === 0 ? 16 : deg % 10 === 0 ? 10 : 5;
    marks.push(`M${(x + Math.cos(a) * r).toFixed(1)} ${(y - Math.sin(a) * r).toFixed(1)}L${(x + Math.cos(a) * (r - len)).toFixed(1)} ${(y - Math.sin(a) * (r - len)).toFixed(1)}`);
  }
  return (
    <g>
      <DrawPath d={`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`} delay={delay} opacity={0.7} />
      <DrawPath d={marks.join("")} delay={delay + 300} opacity={0.5} />
      <DrawPath d={`M${x - r * 0.45} ${y}A${r * 0.45} ${r * 0.45} 0 0 1 ${x + r * 0.45} ${y}`} delay={delay + 500} opacity={0.3} />
    </g>
  );
}

export function HeroBackdrop() {
  return (
    <Backdrop viewBox="0 0 1440 1100">
      {/* Left: arcs struck from the margin, a note and an arrow pointing at the headline */}
      <Arcs cx={0} cy={560} radii={[150, 230, 310]} delay={200} />
      <DrawPath d={handCircle(72, 610, 30, 3)} delay={900} opacity={0.5} />
      <FadeIn delay={1300}>
        <Note x={28} y={450} rotate={-5} size={24}>
          square by default,
        </Note>
        <Note x={40} y={482} rotate={-5} size={24}>
          round if you like
        </Note>
      </FadeIn>
      <DrawPath d={handArrow([205, 440], [318, 372], -34, 4)} delay={1500} opacity={0.7} />

      {/* Right: a set-square, a pencil and a note about the swatches */}
      <SetSquare x={1190} y={200} delay={400} />
      <Pencil x={1130} y={600} rotate={-24} delay={900} />
      <FadeIn delay={1500}>
        <Note x={1220} y={150} rotate={4}>
          pick a colour, any colour
        </Note>
      </FadeIn>
      <DrawPath d={handArrow([1290, 168], [1200, 330], 60, 6)} delay={1700} opacity={0.7} />

      {/* Section shading and construction lines */}
      <DrawPath d={hatch(24, 1020, 80, 50, 9, 2)} delay={1200} opacity={0.35} />
      <DrawPath d="M0 330H1440M720 0V1100" delay={100} opacity={0.08} />
    </Backdrop>
  );
}

export function TokensBackdrop() {
  return (
    <Backdrop viewBox="0 0 1440 900">
      <Protractor x={1230} y={820} r={190} delay={200} />
      <FadeIn delay={900}>
        <Note x={1090} y={730} rotate={-6}>
          0 → 28px
        </Note>
      </FadeIn>
      <DrawPath d={handArrow([1130, 700], [1220, 650], -30, 3)} delay={1000} opacity={0.6} />

      {/* A vertical rule down the left margin, one tick per 4px unit */}
      <DrawPath d="M70 120V780" delay={200} opacity={0.5} />
      <DrawPath d={ticks(70, 120, 66, 10, 14, 7, 5, "left")} delay={500} opacity={0.5} />
      <FadeIn delay={1000}>
        <Note x={92} y={150}>
          1 unit = 4px
        </Note>
      </FadeIn>
      <DrawPath d={handCircle(790, 150, 34, 9)} delay={1200} opacity={0.6} />
      <FadeIn delay={1500}>
        <Note x={845} y={140} rotate={-3}>
          scroll me!
        </Note>
      </FadeIn>
      <DrawPath d={handArrow([905, 160], [1010, 275], -30, 8)} delay={1700} opacity={0.6} />
      <DrawPath d={hatch(1270, 80, 110, 70, 9, 4)} delay={900} opacity={0.3} />
    </Backdrop>
  );
}

export function LibraryBackdrop() {
  return (
    <Backdrop viewBox="0 0 1440 1500">
      <Arcs cx={1440} cy={200} radii={[120, 200]} delay={200} />
      <DrawPath d={handCircle(120, 70, 40, 21)} delay={500} opacity={0.5} />
      <FadeIn delay={900}>
        <Note x={44} y={165} rotate={-4}>
          43 of these,
        </Note>
        <Note x={44} y={197} rotate={-4}>
          all real
        </Note>
      </FadeIn>
      <DrawPath d={handArrow([180, 185], [380, 250], 30, 22)} delay={1100} opacity={0.6} />
      <DrawPath d={hatch(1300, 1380, 100, 60, 9, 7)} delay={900} opacity={0.3} />
      <DrawPath d="M60 1400h110M60 1392v16M170 1392v16" delay={600} opacity={0.5} />
      <FadeIn delay={1100}>
        <Note x={80} y={1385} size={22}>
          the whole shelf
        </Note>
      </FadeIn>
    </Backdrop>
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

/** Arcs struck from both lower corners, mirror images, with a loop arrow and a note. */
export function LoopBackdrop() {
  const side = (flip: boolean) => (
    <g transform={flip ? "translate(1440 0) scale(-1 1)" : undefined}>
      <Arcs cx={0} cy={760} radii={[130, 210, 290]} delay={200} />
      <DrawPath d={hatch(40, 60, 90, 60, 9, 5)} delay={700} opacity={0.3} />
    </g>
  );
  return (
    <Backdrop viewBox="0 0 1440 800">
      {side(false)}
      {side(true)}
      <DrawPath d="M1230 190A40 40 0 1 1 1268 154M1257 144L1270 154L1254 165" delay={900} opacity={0.6} />
      <FadeIn delay={1300}>
        <Note x={1120} y={250} rotate={-4}>
          and again, and again
        </Note>
      </FadeIn>
    </Backdrop>
  );
}
