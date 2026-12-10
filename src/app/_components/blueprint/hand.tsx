import type { ReactNode } from "react";

/*
 * Hand-drawn marks for the landing page backdrops. Every shape is drawn with a
 * little deliberate error (a bowed line, a circle that overshoots its start, a
 * wobble in an arrow) from a seeded generator, so the drawing looks the same on
 * the server and the client but not machine-ruled. Paths are meant for
 * `DrawPath` (they draw themselves on) and `Caption`-like notes in the hand font.
 */

/** A small deterministic random generator (mulberry32). */
function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** A straight line that bows a little, as if drawn freehand against a ruler. */
export function handLine(x1: number, y1: number, x2: number, y2: number, seed = 1, bow = 2.5) {
  const rand = random(seed);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = y2 - y1;
  const dy = x1 - x2;
  const len = Math.hypot(dx, dy) || 1;
  const k = ((rand() - 0.5) * 2 * bow) / len;
  return `M${r1(x1)} ${r1(y1)}Q${r1(mx + dx * k)} ${r1(my + dy * k)} ${r1(x2)} ${r1(y2)}`;
}

/** A circle drawn in one go: it starts slightly off, closes loosely and overlaps itself a touch. */
export function handCircle(cx: number, cy: number, r: number, seed = 1) {
  const rand = random(seed);
  const start = rand() * Math.PI * 2;
  const steps = 14;
  const sweep = Math.PI * 2 * 1.04;
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = start + (sweep * i) / steps;
    const rr = r * (1 + (rand() - 0.5) * 0.035) + (i / steps) * 1.6;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    d += `Q${r1(x)} ${r1(y)} ${r1((x + nx) / 2)} ${r1((y + ny) / 2)}`;
  }
  const last = pts[pts.length - 1];
  return `${d}L${r1(last[0])} ${r1(last[1])}`;
}

/** A curved arrow from `from` to `to` with an open arrowhead. `bend` pushes the curve sideways. */
export function handArrow(from: [number, number], to: [number, number], bend = 40, seed = 1) {
  const rand = random(seed);
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const nx = (y2 - y1) / (Math.hypot(x2 - x1, y2 - y1) || 1);
  const ny = (x1 - x2) / (Math.hypot(x2 - x1, y2 - y1) || 1);
  const cx = mx + nx * bend + (rand() - 0.5) * 6;
  const cy = my + ny * bend + (rand() - 0.5) * 6;
  // Arrowhead along the tangent at the end of the curve.
  const tx = x2 - cx;
  const ty = y2 - cy;
  const tl = Math.hypot(tx, ty) || 1;
  const ux = tx / tl;
  const uy = ty / tl;
  const head = 11;
  const a = (Math.PI / 7) * (1 + (rand() - 0.5) * 0.3);
  const left: [number, number] = [x2 - head * (ux * Math.cos(a) - uy * Math.sin(a)), y2 - head * (uy * Math.cos(a) + ux * Math.sin(a))];
  const right: [number, number] = [x2 - head * (ux * Math.cos(-a) - uy * Math.sin(-a)), y2 - head * (uy * Math.cos(-a) + ux * Math.sin(-a))];
  return `M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(x2)} ${r1(y2)}M${r1(left[0])} ${r1(left[1])}L${r1(x2)} ${r1(y2)}L${r1(right[0])} ${r1(right[1])}`;
}

/** Diagonal hatching inside a box, the way a draughtsman shades a section. */
export function hatch(x: number, y: number, w: number, h: number, gap = 9, seed = 1) {
  const rand = random(seed);
  let d = "";
  for (let k = -h; k < w; k += gap) {
    const xs = Math.max(0, k);
    const xe = Math.min(w, k + h);
    d += handLine(x + xs, y + (xs - k), x + xe, y + (xe - k), seed + Math.floor(rand() * 90), 0.8);
  }
  return d;
}

/** A tick every `step` along a line, longer every `major`; the edge of a ruler or protractor. */
export function ticks(x: number, y: number, count: number, step: number, long = 10, short = 5, major = 5, dir: "down" | "up" | "right" | "left" = "down") {
  let d = "";
  for (let i = 0; i <= count; i++) {
    const len = i % major === 0 ? long : short;
    const p = i * step;
    if (dir === "down") d += `M${x + p} ${y}v${len}`;
    else if (dir === "up") d += `M${x + p} ${y}v${-len}`;
    else if (dir === "right") d += `M${x} ${y + p}h${len}`;
    else d += `M${x} ${y + p}h${-len}`;
  }
  return d;
}

/** A margin note in the hand font. */
export function Note({ x, y, rotate = 0, size = 26, anchor = "start", children }: { x: number; y: number; rotate?: number; size?: number; anchor?: "start" | "middle" | "end"; children: ReactNode }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      stroke="none"
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      className="fill-foreground font-hand"
      style={{ fontSize: size }}
    >
      {children}
    </text>
  );
}
