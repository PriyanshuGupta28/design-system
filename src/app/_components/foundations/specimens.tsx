"use client";

import { createContext, type ReactNode, use, useState } from "react";

import { Input } from "@/components";
import { cn } from "@/lib/utils";

import { CopyWord } from "./copy-word";

const DEFAULT_WORDS = "Draw it once. Theme it forever.";
const Words = createContext({ words: DEFAULT_WORDS, setWords: (_words: string) => {} });

/** Every specimen under this shows the same words, which the reader can change. */
export function SpecimenWords({ children }: { children: ReactNode }) {
  const [words, setWords] = useState(DEFAULT_WORDS);
  return <Words value={{ words, setWords }}>{children}</Words>;
}

export function SpecimenInput() {
  const { words, setWords } = use(Words);
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      Type your own words to see them in every style
      <Input size="lg" value={words} onChange={(event) => setWords(event.target.value)} placeholder={DEFAULT_WORDS} />
    </label>
  );
}

export interface Specimen {
  /** The classes, copied by a click. */
  classes: string;
  /** A name, when the classes are a recipe and not one utility. */
  name?: string;
  /** What the class sets. */
  value?: string;
  /** Words to show in place of the reader's own, where only these show the effect. */
  sample?: string;
}

/** One row per style: what to write on top, what it looks like under it. */
export function Specimens({ items, sampleClassName }: { items: readonly Specimen[]; sampleClassName?: string }) {
  const { words } = use(Words);
  return (
    <ul className="flex flex-col divide-y border-y">
      {items.map((item) => (
        <li key={item.classes} className="flex min-w-0 flex-col gap-3 py-5">
          <div className="flex items-baseline justify-between gap-6">
            <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              {item.name ? <span className="text-sm font-medium">{item.name}</span> : null}
              <CopyWord text={item.classes} />
            </span>
            {item.value ? <span className="shrink-0 font-mono text-xs text-muted-foreground">{item.value}</span> : null}
          </div>
          <p className={cn("min-w-0 overflow-hidden", sampleClassName, item.classes)}>{item.sample ?? (words || DEFAULT_WORDS)}</p>
        </li>
      ))}
    </ul>
  );
}
