import Link from "next/link";

import { ButtonLink } from "@/components";

import { InstallCommand } from "../docs/install-command";

const RINGS = [
  { r: 150, dash: "2 7", speed: "", opacity: 0.5 },
  { r: 240, dash: "1 9", speed: "[animation-direction:reverse]", opacity: 0.35 },
  { r: 340, dash: "3 14", speed: "", opacity: 0.25 },
  { r: 450, dash: "1 12", speed: "[animation-direction:reverse]", opacity: 0.16 },
] as const;

/**
 * The last word. Dashed rings turn slowly around the call to action like the
 * rings of a target drawing, and a ping leaves the centre now and then. The
 * install command is real and copyable, so the section does something.
 */
export function Closing() {
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden px-4 py-28 md:px-6 md:py-40">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="-500 -500 1000 1000"
        fill="none"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[1000px] w-[1000px] max-w-none -translate-x-1/2 -translate-y-1/2 text-foreground [mask-image:radial-gradient(circle,black_30%,transparent_72%)]"
      >
        {RINGS.map((ring) => (
          <circle
            key={ring.r}
            r={ring.r}
            stroke="currentColor"
            strokeOpacity={ring.opacity}
            strokeDasharray={ring.dash}
            className={`animate-orbit [transform-box:fill-box] [transform-origin:center] ${ring.speed}`}
          />
        ))}
        <circle r="90" stroke="currentColor" strokeOpacity="0.25" className="animate-ping-ring [transform-box:fill-box] [transform-origin:center]" />
        {/* crosshair through the centre */}
        <path d="M-500 0H-60M60 0H500M0 -500V-60M0 60V500" stroke="currentColor" strokeOpacity="0.12" />
      </svg>

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <h2 id="cta-heading" className="text-5xl leading-[0.98] font-semibold tracking-tighter text-balance md:text-8xl">
          Start with
          <br />
          the button.
        </h2>
        <p className="max-w-md text-pretty text-muted-foreground md:text-lg">One command adds it to your project, themed by your tokens from the first render.</p>
        <div className="w-full max-w-xl text-left">
          <InstallCommand slug="button" />
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink render={<Link href="/components/button" />} size="lg">
            Open the button docs
          </ButtonLink>
          <ButtonLink render={<Link href="/blueprints" />} variant="outline" size="lg">
            Browse blueprints
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
