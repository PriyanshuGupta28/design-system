import Link from "next/link";

import { ButtonLink } from "@/components";
import { BLUEPRINT_COUNT } from "@/blueprints/registry";

import { HeroBackdrop } from "../blueprint/backdrops";
import { HeroStage } from "./hero-stage";
import { HeroThemePicker } from "./hero-theme-picker";

/** The hero: a centred statement, two actions, a colour to try, and the drawing board. */
export function Hero({ componentCount }: { componentCount: number }) {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden border-b border-border">
      <HeroBackdrop />
      {/* Two crosshairs breathe in the corners of the sheet. */}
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
        <div className="flex max-w-3xl flex-col items-center gap-6 text-center">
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
          <HeroThemePicker />
        </div>

        <HeroStage />
      </div>
    </section>
  );
}
