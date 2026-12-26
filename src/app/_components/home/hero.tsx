import Link from "next/link";

import { ButtonLink } from "@/components";
import { BLUEPRINT_COUNT } from "@/blueprints/registry";

import { HeroColour, HeroCorners } from "./hero-controls";
import { HeroStage } from "./hero-stage";

/**
 * The hero: a centred statement with two actions, a working theme control on
 * each side of it (corners, colour), and the drawing board. No backdrop
 * drawings or guide lines: only a faint dot grid.
 */
export function Hero({ componentCount }: { componentCount: number }) {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden border-b border-border">
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 size-full text-muted-foreground">
        <defs>
          <pattern id="hero-dots" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" fillOpacity="0.35" />
          </pattern>
          <radialGradient id="hero-dots-fade" cx="50%" cy="30%" r="70%">
            <stop offset="0.2" stopColor="white" />
            <stop offset="1" stopColor="black" />
          </radialGradient>
          <mask id="hero-dots-mask">
            <rect width="100%" height="100%" fill="url(#hero-dots-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dots)" mask="url(#hero-dots-mask)" />
      </svg>

      <div className="relative mx-auto flex w-full max-w-page flex-col items-center gap-14 px-4 pt-16 pb-20 md:px-6 md:pt-24 md:pb-28">
        <div className="grid w-full max-w-6xl items-center gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-[calc(var(--spacing)*52)_minmax(0,1fr)_calc(var(--spacing)*52)]">
          <div className="flex flex-col items-center gap-6 text-center sm:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-1">
            <p className="inline-flex items-center gap-2 rounded-full border bg-background/80 py-1 pr-3 pl-2 font-mono text-xs text-muted-foreground backdrop-blur-sm">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inset-0 animate-ping-ring rounded-full bg-foreground" />
                <span className="relative size-2 rounded-full bg-foreground" />
              </span>
              Open source · React · Base UI · Tailwind
            </p>
            <h1
              id="hero-heading"
              className="text-5xl leading-[1.02] font-semibold tracking-tighter text-balance md:text-7xl"
            >
              Draw it once.
              <br />
              <span className="text-muted-foreground">Theme it forever.</span>
            </h1>
            <p className="max-w-2xl text-lg text-pretty text-muted-foreground md:text-xl">
              A React design system where every colour, radius and shadow is a named token. Accessible components, {BLUEPRINT_COUNT} ready-made
              blueprints, and rules an AI agent can follow.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink render={<Link href="/components" />} size="lg">
                Browse {componentCount} components
              </ButtonLink>
              <ButtonLink render={<Link href="/blueprints" />} variant="outline" size="lg">
                See {BLUEPRINT_COUNT} blueprints
              </ButtonLink>
            </div>
          </div>
          <HeroCorners className="xl:col-start-1 xl:row-start-1" />
          <HeroColour className="xl:col-start-3 xl:row-start-1" />
        </div>

        <HeroStage />
      </div>
    </section>
  );
}
