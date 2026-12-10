import Link from "next/link";

import { BLUEPRINT_CATEGORIES, BLUEPRINT_COUNT } from "@/blueprints/registry";

import { DrawPath } from "../blueprint/primitives";
import { Reveal } from "../blueprint/reveal";
import { Sheet } from "../blueprint/sheet";

/** All blueprint categories as links; each underlines itself on, one after another. */
export function BlueprintsTeaser() {
  return (
    <Reveal>
      <Sheet label={`Fig. 07 · ${BLUEPRINT_COUNT} blueprints, ${BLUEPRINT_CATEGORIES.length} categories`} bodyClassName="p-5 md:p-8">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
          {BLUEPRINT_CATEGORIES.map((category, index) => (
            <li key={category.slug}>
              <Link
                href={`/blueprints/${category.slug}`}
                className="group/chip relative inline-flex items-baseline gap-1.5 rounded-sm py-1 text-lg font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:text-2xl"
              >
                {category.title}
                <span className="font-mono text-xs text-muted-foreground">{category.ids.length}</span>
                <svg aria-hidden="true" focusable="false" viewBox="0 0 100 4" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-0.5 h-1 w-full text-foreground">
                  <DrawPath d="M0 2H100" delay={index * 60} vectorEffect="non-scaling-stroke" opacity={0.25} />
                </svg>
                <svg aria-hidden="true" focusable="false" viewBox="0 0 100 4" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-0.5 h-1 w-full origin-left scale-x-0 text-foreground transition-transform duration-normal ease-standard group-hover/chip:scale-x-100 group-focus-visible/chip:scale-x-100 motion-reduce:transition-none">
                  <path d="M0 2H100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </Sheet>
    </Reveal>
  );
}
