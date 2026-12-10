"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { useInView } from "@/hooks";
import { cn } from "@/lib/utils";

interface Move {
  title: string;
  code: string;
  body: string;
}

const MOVES: readonly Move[] = [
  { title: "Read", code: "SKILL.md", body: "The agent loads the rules before it touches a file." },
  { title: "Place", code: "primitives/switch/", body: "The layer and the folder follow from what is being built." },
  { title: "Style", code: "bg-primary rounded-md", body: "Only token-backed classes, so both themes just work." },
  { title: "Verify", code: "tsc · eslint · build", body: "Typed variants and lint rules catch what a reviewer would." },
] as const;

/** Station centres along the rail, in SVG units. */
const X = [125, 375, 625, 875] as const;
const RAIL_Y = 170;
const STEP_MS = 2300;
const EASE = "cubic-bezier(0.77, 0, 0.175, 1)";

/** A line that is drawn while `on` and retracts when not. */
function Line({ d, on, delay = 0, opacity = 1, width = 1 }: { d: string; on: boolean; delay?: number; opacity?: number; width?: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeOpacity={opacity}
      strokeDasharray="1"
      style={{
        strokeDashoffset: on ? 0 : 1,
        transition: on ? `stroke-dashoffset 800ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms` : "stroke-dashoffset 200ms ease-in",
      }}
    />
  );
}

function Pop({ on, delay = 0, children }: { on: boolean; delay?: number; children: ReactNode }) {
  return <g style={{ opacity: on ? 1 : 0, transition: on ? `opacity 500ms ease-out ${delay}ms` : "opacity 150ms ease-in" }}>{children}</g>;
}

const mono = "fill-muted-foreground font-mono text-[10px]";

/**
 * A little assembly line. One part rides a rail through four gates; at each it
 * is changed and the gate keeps its mark, so by the end the whole job is on
 * show: the rules read, the layer picked, the tokens applied, the checks green.
 * Then the part is swapped for a new one and it runs again. Starts when it
 * scrolls into view; under reduced motion it shows the finished line.
 */
export function Process() {
  const { ref, inView } = useInView<HTMLDivElement>("0px 0px -20% 0px");
  const [step, setStep] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!inView || reduced) return;
    let current = 0;
    const timers: number[] = [];
    const id = window.setInterval(() => {
      if (current < MOVES.length - 1) {
        current += 1;
        setStep(current);
        return;
      }
      // After the last gate: the part leaves, the line clears, a new part arrives.
      setHidden(true);
      timers.push(
        window.setTimeout(() => {
          current = 0;
          setStep(0);
        }, 600),
        window.setTimeout(() => setHidden(false), 900),
      );
    }, STEP_MS);
    return () => {
      window.clearInterval(id);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [inView, reduced]);

  const at = reduced ? MOVES.length - 1 : step;
  const lit = (i: number) => reduced || (inView && at >= i);
  const filled = at >= 2;

  const part: CSSProperties = {
    transform: `translate(${X[at]}px, ${RAIL_Y}px)`,
    transition: hidden ? "opacity 300ms ease" : `transform 900ms ${EASE}, opacity 300ms ease`,
    opacity: hidden || !inView ? 0 : 1,
  };

  return (
    <div ref={ref} className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <svg viewBox="0 0 1000 250" fill="none" aria-hidden="true" focusable="false" className="hidden h-auto w-full text-foreground md:block">
        {/* the rail, and a dashed flow along it */}
        <path d={`M20 ${RAIL_Y}H980`} stroke="currentColor" strokeOpacity="0.3" />
        <path d={`M20 ${RAIL_Y + 6}H980`} stroke="currentColor" strokeOpacity="0.15" strokeDasharray="2 8" className="animate-flow" />

        {/* gates */}
        {X.map((x, i) => (
          <g key={x}>
            <path d={`M${x - 46} ${RAIL_Y + 22}V${RAIL_Y - 22}H${x + 46}V${RAIL_Y + 22}`} stroke="currentColor" strokeOpacity={lit(i) ? 0.9 : 0.3} style={{ transition: "stroke-opacity 400ms ease" }} />
            <circle cx={x} cy={RAIL_Y + 52} r="11" className={lit(i) ? "fill-foreground" : "fill-background"} stroke="currentColor" strokeOpacity={lit(i) ? 1 : 0.4} style={{ transition: "fill 400ms ease" }} />
            <text x={x} y={RAIL_Y + 56} textAnchor="middle" stroke="none" className={cn("font-mono text-[11px]", lit(i) ? "fill-background" : "fill-muted-foreground")}>
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        ))}

        {/* 1 Read: a document the agent scans */}
        <g transform={`translate(${X[0]} 0)`}>
          <Line on={lit(0)} d="M-22 38V104H22V54L6 38Z" opacity={0.9} />
          <Line on={lit(0)} d="M6 38V54H22" opacity={0.6} delay={150} />
          {[66, 78, 90].map((y, k) => (
            <Line key={y} on={lit(0)} d={`M-12 ${y}H${k === 2 ? 4 : 12}`} opacity={0.5} delay={300 + k * 150} />
          ))}
          <Pop on={lit(0)} delay={700}>
            <text y="126" textAnchor="middle" stroke="none" className={mono}>
              4 rules
            </text>
          </Pop>
        </g>

        {/* 2 Place: three layers, the lowest one is chosen */}
        <g transform={`translate(${X[1]} 0)`}>
          {["patterns", "composites", "primitives"].map((name, k) => (
            <g key={name}>
              <Line on={lit(1)} d={`M-44 ${44 + k * 28}H44V${64 + k * 28}H-44Z`} opacity={k === 2 ? 1 : 0.4} delay={k * 140} width={k === 2 ? 1.4 : 1} />
              <Pop on={lit(1)} delay={400 + k * 120}>
                <text y={58 + k * 28} textAnchor="middle" stroke="none" className={cn("font-mono text-[10px]", k === 2 ? "fill-foreground" : "fill-muted-foreground")}>
                  {name}
                </text>
              </Pop>
            </g>
          ))}
          <Line on={lit(1)} d="M60 54V106M54 98L60 106L66 98" opacity={0.6} delay={700} />
        </g>

        {/* 3 Style: three tokens flow onto the part */}
        <g transform={`translate(${X[2]} 0)`}>
          {[-34, 0, 34].map((dx, k) => (
            <g key={dx}>
              <Pop on={lit(2)} delay={k * 140}>
                <rect x={dx - 11} y="40" width="22" height="22" className={k === 0 ? "fill-foreground" : k === 1 ? "fill-muted-foreground" : "fill-secondary"} stroke="currentColor" />
              </Pop>
              <Line on={lit(2)} d={`M${dx} 62V${RAIL_Y - 30}`} opacity={0.5} delay={300 + k * 140} />
            </g>
          ))}
          <Pop on={lit(2)} delay={800}>
            <text y="30" textAnchor="middle" stroke="none" className={mono}>
              0 raw values
            </text>
          </Pop>
        </g>

        {/* 4 Verify: three checks go green one after another */}
        <g transform={`translate(${X[3]} 0)`}>
          {["tsc", "eslint", "build"].map((name, k) => (
            <g key={name} transform={`translate(-34 ${46 + k * 26})`}>
              <Pop on={lit(3)} delay={k * 260}>
                <text y="10" stroke="none" className="fill-foreground font-mono text-[11px]">
                  {name}
                </text>
              </Pop>
              <Line on={lit(3)} d="M50 6L56 12L68 -2" delay={200 + k * 260} width={1.6} />
              <Line on={lit(3)} d="M0 16H68" opacity={0.25} delay={k * 260} />
            </g>
          ))}
        </g>

        {/* the part */}
        <g style={part}>
          <rect
            x="-34"
            y="-20"
            width="68"
            height="40"
            stroke="currentColor"
            strokeDasharray={at === 0 ? "4 4" : undefined}
            className={filled ? "fill-primary" : "fill-background"}
            style={{ rx: filled ? "10px" : "0px", transition: "all 600ms ease" }}
          />
          <text textAnchor="middle" y="5" stroke="none" className={cn("text-[13px] font-medium", filled ? "fill-primary-foreground" : "fill-foreground")} style={{ transition: "fill 400ms ease" }}>
            Switch
          </text>
        </g>
      </svg>

      <ol className="grid gap-6 md:grid-cols-4 md:gap-0">
        {MOVES.map((move, i) => (
          <li key={move.title} className={cn("flex flex-col items-center gap-2 px-4 text-center transition-opacity duration-slow ease-standard", reduced || at === i ? "opacity-100" : "md:opacity-45")}>
            <span className="font-mono text-xs text-muted-foreground md:hidden">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-lg font-semibold tracking-tight">{move.title}</h3>
            <p className="text-sm text-pretty text-muted-foreground">{move.body}</p>
            <code className="border bg-surface px-2.5 py-1 font-mono text-xs">{move.code}</code>
          </li>
        ))}
      </ol>
    </div>
  );
}
