"use client";

import { useRef } from "react";

import { SITE } from "../../_config/site";
import { Reveal } from "../blueprint/reveal";

const W = 1200;
const H = 300;

/**
 * The wordmark, drawn as an outline that traces itself on, then fades toward the bottom edge.
 * The glyphs are filled with the page colour and stroked underneath (paint-order) so the
 * overlapping contours of the variable font (the n's stem, the a's tail) don't show as stray lines.
 * Hovering sweeps a soft light across the letters: a radial fill that follows the pointer.
 */
export function Wordmark() {
  const light = useRef<SVGRadialGradientElement>(null);
  const glow = useRef<SVGGElement>(null);

  function move(event: React.PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * W;
    const y = ((event.clientY - box.top) / box.height) * H;
    light.current?.setAttribute("cx", String(x));
    light.current?.setAttribute("cy", String(y));
    light.current?.setAttribute("fx", String(x));
    light.current?.setAttribute("fy", String(y));
    glow.current?.style.setProperty("opacity", "1");
  }

  function leave() {
    glow.current?.style.setProperty("opacity", "0");
  }

  const textProps = {
    x: 600,
    y: 262,
    textAnchor: "middle",
    fontSize: 330,
    fontWeight: 700,
    letterSpacing: -14,
  } as const;

  return (
    <Reveal aria-hidden="true" className="select-none">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        focusable="false"
        className="block h-auto w-full text-foreground"
        onPointerMove={move}
        onPointerLeave={leave}
      >
        <defs>
          <linearGradient id="footer-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.15" stopColor="white" />
            <stop offset="0.95" stopColor="black" />
          </linearGradient>
          <mask id="footer-fade-mask">
            <rect width={W} height={H} fill="url(#footer-fade)" />
          </mask>
          <radialGradient id="footer-light" ref={light} gradientUnits="userSpaceOnUse" cx="600" cy="150" fx="600" fy="150" r="190">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g mask="url(#footer-fade-mask)">
          <text
            {...textProps}
            fill="var(--color-background)"
            stroke="currentColor"
            strokeWidth="3"
            paintOrder="stroke"
            className="bp-draw-text font-sans"
          >
            {SITE.name}
          </text>
          <g ref={glow} className="transition-opacity duration-300 ease-standard motion-reduce:transition-none" style={{ opacity: 0 }}>
            <text {...textProps} fill="url(#footer-light)" className="font-sans">
              {SITE.name}
            </text>
          </g>
        </g>
      </svg>
    </Reveal>
  );
}
