const STEPS = [
  { title: "Read", code: "SKILL.md", body: "The agent loads the rules before it touches a file." },
  { title: "Place", code: "primitives/switch/", body: "The layer and the folder follow from what is being built." },
  { title: "Style", code: "bg-primary rounded-lg", body: "Only token-backed classes, so both themes just work." },
  { title: "Verify", code: "tsc · eslint · build", body: "Typed variants and lint rules catch what a reviewer would." },
] as const;

/** The four moves an agent makes, joined by a rail with a dot that keeps travelling along it. */
export function Workflow() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute top-[22px] right-6 left-6 hidden h-px bg-border lg:block">
        <span className="animate-travel absolute -top-[3px] size-[7px] -translate-x-1/2 rounded-full bg-foreground" />
      </div>
      <ol className="grid gap-8 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative flex flex-col gap-3">
            <span className="relative z-10 flex size-11 items-center justify-center rounded-full border bg-background font-mono text-sm shadow-well">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-medium tracking-tight">{step.title}</h3>
            <p className="text-sm text-pretty text-muted-foreground">{step.body}</p>
            <p className="relative w-fit rounded-md border bg-surface px-2.5 py-1 font-mono text-xs">
              {step.code}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
