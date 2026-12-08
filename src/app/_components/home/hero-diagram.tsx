"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/*
 * Choreography, in the order the eye reads it:
 *   1. the guides of the old drawing retract (fast, ease-in),
 *   2. the shape morphs: outer first, then inner, then parts, then handles and
 *      dimensions, each a beat behind the last (follow-through),
 *   3. the new guides draw on one after another (slow, ease-out),
 *   4. hold, so it can be read.
 * Structure moves on an in-out curve, physical things (the thumb) get a small
 * overshoot, and nothing ever pops: lines draw, everything else cross-fades.
 */
const RETRACT_MS = 380;
const MORPH_MS = 1400;
const DRAW_MS = 1000;
const HOLD_MS = 1500;
const EASE_MORPH = "cubic-bezier(0.77, 0, 0.175, 1)";
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_SPRING = "cubic-bezier(0.34, 1.45, 0.64, 1)";

const GRID_X = Array.from({ length: 14 }, (_, i) => 60 + i * 34);
const GRID_Y = [100, 134, 168, 202, 236, 270, 304, 338, 372, 406];

/** x, y, width, height, corner radius. A zero-size box is hidden. */
type Box = readonly [number, number, number, number, number];
type Parts = readonly [Box, Box];

interface Stage {
  name: string;
  outer: Box;
  inner: Box;
  parts: Parts;
  /** A second pose, entered after the guides are in (the switch thumb, the slider thumb). */
  alt?: Parts;
  /** The area measured by the dimension lines; defaults to the outer shape. */
  dim?: readonly [number, number, number, number];
  width: string;
  height: string;
}

const none: Box = [300, 260, 0, 0, 0];

/** Units: 40 = 1u. The centre of the drawing is (300, 260). */
const STAGES: readonly Stage[] = [
  { name: "Avatar", outer: [180, 140, 240, 240, 120], inner: none, parts: [none, none], width: "6u", height: "6u" },
  { name: "Badge", outer: [140, 180, 320, 160, 80], inner: none, parts: [none, none], width: "8u", height: "4u" },
  {
    name: "Switch",
    outer: [140, 180, 320, 160, 80],
    inner: none,
    parts: [[160, 220, 120, 80, 40], none],
    alt: [[320, 220, 120, 80, 40], none],
    width: "8u",
    height: "4u",
  },
  { name: "Button", outer: [140, 180, 320, 160, 34], inner: [152, 192, 296, 136, 22], parts: [[180, 236, 240, 28, 6], none], width: "8u", height: "4u" },
  { name: "Card", outer: [180, 140, 240, 240, 28], inner: [220, 180, 160, 160, 8], parts: [none, none], width: "6u", height: "6u" },
  {
    name: "Slider",
    outer: [140, 252, 320, 16, 8],
    inner: none,
    parts: [[188, 240, 64, 40, 20], none],
    alt: [[348, 240, 64, 40, 20], none],
    dim: [140, 180, 320, 160],
    width: "8u",
    height: "",
  },
];

/* ------------------------------------------------------------------ helpers */

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

const pill = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x + r}a${r} ${r} 0 0 1 ${-r} ${-r}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

/** Horizontal measure with end ticks. */
const measure = (x1: number, y: number, x2: number) =>
  `M${x1} ${y}H${x2}M${x1} ${y - 6}v12M${x2} ${y - 6}v12`;

/** A rect whose geometry is set as attributes and as CSS, so it tweens. */
function Shape({
  box,
  opacity = 1,
  solid,
  stroke = "currentColor",
  delay = 0,
  ease = EASE_MORPH,
  duration = MORPH_MS,
  className,
}: {
  box: Box;
  opacity?: number;
  solid?: boolean;
  stroke?: string;
  delay?: number;
  ease?: string;
  duration?: number;
  className?: string;
}) {
  const [x, y, width, height, rx] = box;
  const style = {
    x: `${x}px`,
    y: `${y}px`,
    width: `${width}px`,
    height: `${height}px`,
    rx: `${rx}px`,
    opacity: width === 0 || height === 0 ? 0 : opacity,
    transition: `all ${duration}ms ${ease} ${delay}ms`,
  } as CSSProperties;
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      stroke={solid ? "none" : stroke}
      fill={solid ? "currentColor" : undefined}
      className={className}
      style={style}
    />
  );
}

/** A line that draws itself on (and retracts) via one normalised dash. */
function Draw({
  d,
  active,
  delay = 0,
  opacity = 1,
  width = 1,
}: {
  d: string;
  active: boolean;
  delay?: number;
  opacity?: number;
  width?: number;
}) {
  return (
    <path
      d={d}
      pathLength={1}
      stroke="currentColor"
      strokeWidth={width}
      strokeOpacity={opacity}
      strokeDasharray="1"
      fill="none"
      style={{
        strokeDashoffset: active ? 0 : 1,
        transition: active
          ? `stroke-dashoffset ${DRAW_MS}ms ${EASE_OUT} ${delay}ms`
          : `stroke-dashoffset ${RETRACT_MS}ms ease-in`,
      }}
    />
  );
}

/** Anything that is not a line: cross-fades with a small rise. */
function Fade({
  active,
  delay = 0,
  children,
  as: Tag = "g",
  ...rest
}: {
  active: boolean;
  delay?: number;
  children: ReactNode;
  as?: "g" | "text";
} & Record<string, unknown>) {
  return (
    <Tag
      {...rest}
      style={{
        opacity: active ? 1 : 0,
        transition: active
          ? `opacity 700ms ease-out ${delay}ms`
          : `opacity ${RETRACT_MS}ms ease-in`,
      }}
    >
      {children}
    </Tag>
  );
}

const Caption = ({ x, y, anchor = "middle", children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; children: ReactNode }) => (
  <text x={x} y={y} textAnchor={anchor} stroke="none" className="fill-muted-foreground text-[12px]">
    {children}
  </text>
);

function Handle({ cx, cy, delay }: { cx: number; cy: number; delay: number }) {
  return (
    <circle
      r="3.5"
      cx={cx}
      cy={cy}
      stroke="currentColor"
      strokeWidth="1"
      className="fill-background"
      style={{ cx: `${cx}px`, cy: `${cy}px`, transition: `all ${MORPH_MS}ms ${EASE_MORPH} ${delay}ms` } as CSSProperties}
    />
  );
}

/** Width or height of the shape with end ticks; it slides along with the morph. */
function Dim({ box, label, side, shown }: { box: readonly [number, number, number, number]; label: string; side: "top" | "right"; shown: boolean }) {
  const [x, y, w, h] = box;
  const top = side === "top";
  const len = top ? w : h;
  const origin = top ? `translate(${x}px, ${y - 44}px)` : `translate(${x + w + 44}px, ${y}px)`;
  const mid = top ? `translate(${x + w / 2}px, ${y - 40}px)` : `translate(${x + w + 44}px, ${y + h / 2 + 4}px)`;
  const present = label !== "";
  const slide = `transform ${MORPH_MS}ms ${EASE_MORPH} 160ms`;
  return (
    <g className="text-muted-foreground" style={{ opacity: present ? 1 : 0, transition: "opacity 500ms ease" }}>
      <g style={{ transform: origin, transition: slide }}>
        {top ? (
          <>
            <Shape box={[0, 0, len, 1, 0]} solid opacity={0.7} delay={160} />
            <Shape box={[0, -6, 1, 12, 0]} solid delay={160} />
            <Shape box={[len, -6, 1, 12, 0]} solid delay={160} />
          </>
        ) : (
          <>
            <Shape box={[0, 0, 1, len, 0]} solid opacity={0.7} delay={160} />
            <Shape box={[-6, 0, 12, 1, 0]} solid delay={160} />
            <Shape box={[-6, len, 12, 1, 0]} solid delay={160} />
          </>
        )}
      </g>
      <g style={{ transform: mid, transition: slide }}>
        <text
          textAnchor="middle"
          stroke="var(--ds-color-background)"
          strokeWidth="10"
          paintOrder="stroke"
          className="fill-muted-foreground text-[12px]"
          style={{ opacity: shown ? 1 : 0, transition: shown ? "opacity 600ms ease-out 200ms" : `opacity ${RETRACT_MS}ms ease-in` }}
        >
          {label}
        </text>
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ guides */

/** Drawn only while its stage is current and the drawing is settled. */
function Guides({ index, shown }: { index: number; shown: boolean }) {
  const on = (...stages: number[]) => shown && stages.includes(index);
  const soft = 0.35;
  return (
    <g stroke="currentColor" strokeWidth="1" fill="none" className="text-muted-foreground">
      {/* centre lines, for the round and the long shapes */}
      <Draw active={on(0, 1, 2)} d="M300.5 120V400" opacity={soft} />
      <Draw active={on(0, 1, 2)} d="M150 260H450" opacity={soft} delay={80} />

      {/* 0 Avatar: r = 3u over a 45 degree wedge */}
      <Fade active={on(0)} delay={500}>
        <path d="M300 260L420 260A120 120 0 0 0 384.85 175.15Z" fill="url(#hero-hatch)" stroke="none" />
      </Fade>
      <Draw active={on(0)} d="M300 260L384.85 175.15" opacity={0.8} delay={200} />
      <Draw active={on(0)} d="M350 260A50 50 0 0 0 335.36 224.64" delay={450} />
      <Fade active={on(0)} delay={700}>
        <g transform="translate(342 218) rotate(-45)">
          <Caption x={0} y={-6}>r = 3u</Caption>
        </g>
        <Caption x={360} y={250} anchor="start">45°</Caption>
      </Fade>

      {/* 1 Badge: two circles make the pill */}
      <Draw active={on(1)} d={circle(220, 260, 80)} opacity={0.6} delay={200} />
      <Draw active={on(1)} d={circle(380, 260, 80)} opacity={0.6} delay={420} />
      <Fade active={on(1)} delay={800}>
        <circle cx="220" cy="260" r="2.5" fill="currentColor" stroke="none" />
        <circle cx="380" cy="260" r="2.5" fill="currentColor" stroke="none" />
      </Fade>

      {/* 2 Switch: half a unit of air around the thumb */}
      <Draw active={on(2)} d={measure(140, 364, 160)} delay={200} />
      <Fade active={on(2)} delay={600}>
        <Caption x={150} y={386}>½u</Caption>
        <Caption x={300} y={386}>thumb · 3u × 2u</Caption>
      </Fade>

      {/* 3 Button: padding and the circle that makes the corner */}
      <Draw active={on(3)} d="M180 160V360M420 160V360" opacity={0.5} delay={150} />
      <Draw active={on(3)} d={measure(140, 304, 180)} delay={350} />
      <Draw active={on(3)} d={circle(174, 214, 34)} opacity={0.6} delay={250} />
      <Fade active={on(3)} delay={700}>
        <circle cx="174" cy="214" r="2.5" fill="currentColor" stroke="none" />
        <Caption x={160} y={292}>1u</Caption>
      </Fade>

      {/* 4 Card: one unit of padding, a 4u body, a corner circle */}
      <Draw active={on(4)} d={circle(208, 168, 28)} opacity={0.6} delay={150} />
      <Draw active={on(4)} d={measure(380, 304, 420)} delay={350} />
      <Draw active={on(4)} d={measure(220, 362, 380)} delay={500} />
      <Fade active={on(4)} delay={800}>
        <circle cx="208" cy="168" r="2.5" fill="currentColor" stroke="none" />
        <Caption x={400} y={292}>1u</Caption>
        <Caption x={300} y={354}>4u</Caption>
      </Fade>

      {/* 5 Slider: where the thumb started, how far it travels, the scale */}
      <Draw active={on(5)} d={pill(188, 240, 64, 40, 20)} opacity={0.6} delay={150} />
      <Draw active={on(5)} d={measure(220, 212, 380)} delay={400} />
      <Draw active={on(5)} d={measure(140, 330, 460) + "M300 324v12"} opacity={0.7} delay={550} />
      <Fade active={on(5)} delay={800}>
        <Caption x={300} y={204}>4u</Caption>
        <Caption x={140} y={354}>0%</Caption>
        <Caption x={300} y={354}>50%</Caption>
        <Caption x={460} y={354}>100%</Caption>
      </Fade>
    </g>
  );
}

/* ---------------------------------------------------------------- component */

const wait = (ms: number, alive: { current: boolean }) =>
  new Promise<void>((resolve) => window.setTimeout(() => alive.current && resolve(), ms));

/**
 * A blueprint that never stops redrawing itself: avatar, badge, switch,
 * button, card and slider are one set of shapes that melt into each other
 * with the measurements that make each one. Decorative (`aria-hidden`);
 * colours are tokens through currentColor. With reduced motion it stays on
 * the first drawing.
 */
export function HeroDiagram({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(true);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const alive = { current: true };
    (async () => {
      let i = 0;
      await wait(500, alive);
      while (alive.current) {
        const stage = STAGES[i];
        await wait(DRAW_MS + 400, alive);
        if (stage?.alt) {
          setBeat(1);
          await wait(1500, alive);
        }
        await wait(HOLD_MS, alive);
        setShown(false);
        await wait(RETRACT_MS + 60, alive);
        i = (i + 1) % STAGES.length;
        setBeat(0);
        setIndex(i);
        await wait(MORPH_MS * 0.7, alive);
        setShown(true);
        await wait(MORPH_MS * 0.3, alive);
      }
    })();
    return () => {
      alive.current = false;
    };
  }, []);

  const stage = STAGES[index] ?? STAGES[0];
  const parts = beat === 1 && stage.alt ? stage.alt : stage.parts;
  const [ox, oy, ow, oh] = stage.outer;
  const dim = stage.dim ?? ([ox, oy, ow, oh] as const);
  const slidingThumb = beat === 1 && stage.alt;

  return (
    <svg
      viewBox="0 0 600 520"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("text-foreground motion-reduce:[&_*]:!transition-none", className)}
    >
      <defs>
        <pattern id="hero-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.45" />
        </pattern>
        {/* the frame is lit from the top, like the button */}
        <linearGradient id="hero-lit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.38" />
        </linearGradient>
        <radialGradient id="hero-vignette">
          <stop offset="0.35" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="hero-grid-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="520">
          <rect x="40" y="80" width="480" height="350" fill="url(#hero-vignette)" />
        </mask>
      </defs>

      <g stroke="currentColor" strokeWidth="1" opacity="0.14" mask="url(#hero-grid-mask)">
        {GRID_X.map((x) => (
          <line key={`v${x}`} x1={x} y1="80" x2={x} y2="430" />
        ))}
        {GRID_Y.map((y) => (
          <line key={`h${y}`} x1="40" y1={y} x2="520" y2={y} />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="1" opacity="0.55" className="text-muted-foreground">
        <path d="M44 120h24M56 108v24" />
        <path d="M530 440h24M542 428v24" />
        <path d="M290 260h20M300 250v20" opacity="0.7" />
      </g>

      <Guides index={index} shown={shown} />

      {/* the shapes that morph, each a beat behind the one before */}
      <Shape box={stage.outer} stroke="url(#hero-lit)" className="fill-foreground/[0.04]" />
      <Shape box={stage.inner} opacity={0.4} delay={80} />
      {parts.map((box, i) => (
        <Shape
          key={i}
          box={box}
          opacity={0.9}
          delay={slidingThumb ? 0 : 160}
          duration={slidingThumb ? 1000 : MORPH_MS}
          ease={slidingThumb ? EASE_SPRING : EASE_MORPH}
        />
      ))}
      <Handle cx={ox + ow / 2} cy={oy} delay={120} />
      <Handle cx={ox + ow / 2} cy={oy + oh} delay={120} />
      <Handle cx={ox} cy={oy + oh / 2} delay={120} />
      <Handle cx={ox + ow} cy={oy + oh / 2} delay={120} />

      <Dim box={dim} label={stage.width} side="top" shown={shown} />
      <Dim box={dim} label={stage.height} side="right" shown={shown} />

      <g className="text-muted-foreground">
        <path d="M140 440h40M140 434v12M180 434v12" stroke="currentColor" strokeWidth="1" />
        <Caption x={160} y={462}>u</Caption>
      </g>
      <g style={{ opacity: shown ? 1 : 0, transition: shown ? "opacity 700ms ease-out 300ms" : `opacity ${RETRACT_MS}ms ease-in` }}>
        <text x="460" y="462" textAnchor="end" className="fill-muted-foreground font-mono text-[12px]">
          {String(index + 1).padStart(2, "0")} / {stage.name}
        </text>
      </g>
    </svg>
  );
}
