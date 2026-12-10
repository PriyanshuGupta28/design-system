import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

/** The centre line of the request pipe, from the left margin to the document edge. */
const PIPE = "M40 320 H150 C215 320 215 235 280 235 H350";
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const LOOP = "6s";

/** Starts after `delay` and holds its end state. */
function once(name: string, ms: number, delay: number): CSSProperties {
  return { animation: `${name} ${ms}ms ${EASE} ${delay}ms both` };
}

/**
 * The 404 drawing: a request pipe bends toward a dashed document that is not
 * there. It draws on, a dot travels the pipe and a ring pings where it meets
 * the page. All strokes are currentColor, so it follows the theme. Reduced
 * motion shows the finished drawing (the global rule in motion.css zeroes the
 * animations).
 */
export function NotFoundDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 490"
      role="img"
      aria-label="A request pipe leads toward a dashed document marked 404: no page at this address."
      className={cn("h-auto w-full max-w-xl text-foreground", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <defs>
        <clipPath id="nf-pipe-reveal">
          <rect
            x="0"
            y="0"
            width="640"
            height="490"
            style={{ ...once("ds-reveal", 1400, 200), transformBox: "fill-box", transformOrigin: "left" }}
          />
        </clipPath>
      </defs>

      {/* Registration marks */}
      <g className="text-muted-foreground" strokeWidth="1">
        {(
          [
            [20, 40],
            [235, 270],
            [160, 255],
            [600, 405],
          ] as const
        ).map(([x, y], index) => (
          <path
            key={`${x}-${y}`}
            d={`M${x - 8} ${y}h16M${x} ${y - 8}v16`}
            style={{ animation: `ds-blink ${LOOP} ease-in-out ${index * 700}ms infinite` }}
          />
        ))}
      </g>

      {/* Document: a dashed outline that was never built */}
      <g className="text-muted-foreground" strokeDasharray="5 5" style={once("ds-fade-up", 900, 900)}>
        <path d="M350 60H520L560 100V380H350Z" />
        <path d="M520 60V100H560" />
      </g>
      {/* Centre lines */}
      <g className="text-muted-foreground" strokeDasharray="14 4 2 4" opacity="0.6" style={once("ds-fade-up", 900, 1100)}>
        <path d="M455 40V400" />
        <path d="M330 235H580" />
      </g>
      <text
        x="455"
        y="241"
        textAnchor="middle"
        className="fill-foreground stroke-background font-mono"
        paintOrder="stroke"
        strokeWidth="8"
        fontSize="16"
        style={once("ds-fade-up", 900, 1300)}
      >
        404
      </text>

      {/* "u" dimension above the pipe end */}
      <g className="text-muted-foreground" style={once("ds-fade-up", 900, 1500)}>
        <path d="M285 200H350M285 192V208M350 192V208" />
        <text x="317" y="188" textAnchor="middle" className="fill-current font-mono" stroke="none" fontSize="12">
          u
        </text>
      </g>

      {/* "R40" leader to the bend */}
      <g className="text-muted-foreground" style={once("ds-fade-up", 900, 1500)}>
        <path d="M105 215H170L205 262" />
        <text x="60" y="219" className="fill-current font-mono" stroke="none" fontSize="12">
          R40
        </text>
      </g>

      {/* The request pipe: an outlined tube made of two strokes */}
      <g clipPath="url(#nf-pipe-reveal)">
        <path d={PIPE} stroke="currentColor" strokeWidth="34" strokeLinecap="butt" />
        <path d={PIPE} className="stroke-background" strokeWidth="32" strokeLinecap="butt" />
      </g>
      <path d="M40 303V337" style={once("ds-reveal", 1400, 200)} />
      <circle cx="96" cy="320" r="5" style={once("ds-fade-up", 700, 900)} />
      <text
        x="40"
        y="372"
        className="fill-foreground font-mono"
        stroke="none"
        fontSize="14"
        style={once("ds-fade-up", 900, 900)}
      >
        Request
      </text>

      {/* The request itself, riding the pipe over and over */}
      <circle
        r="7"
        className="fill-foreground"
        stroke="none"
        style={{
          offsetPath: `path("${PIPE}")`,
          animation: `ds-run 2.4s cubic-bezier(0.65, 0, 0.35, 1) 1800ms infinite`,
        }}
      />
      {/* Where it lands, nothing answers */}
      <circle
        cx="350"
        cy="235"
        r="16"
        className="text-muted-foreground"
        strokeDasharray="3 3"
        style={{ animation: `ds-ping 2.4s ease-out 1800ms infinite`, transformBox: "fill-box", transformOrigin: "center" }}
      />

      {/* Destination dimension */}
      <g className="text-muted-foreground" style={once("ds-fade-up", 900, 1700)}>
        <path d="M350 415H560M350 405V425M560 405V425" />
        <path d="M346 419L354 411M556 419L564 411" />
        <text x="455" y="406" textAnchor="middle" className="fill-current font-mono" stroke="none" fontSize="14">
          Destination
        </text>
        <text x="455" y="462" textAnchor="middle" className="fill-current font-mono" stroke="none" fontSize="13">
          No page at this address
        </text>
      </g>
    </svg>
  );
}
