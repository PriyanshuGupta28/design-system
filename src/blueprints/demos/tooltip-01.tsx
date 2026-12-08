import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components";
import { CodeIcon, CopyIcon, PlusIcon } from "@/icons";

const actions = [
  { hint: "New snippet", icon: PlusIcon, keys: "N" },
  { hint: "Duplicate", icon: CopyIcon, keys: "D" },
  { hint: "View source", icon: CodeIcon, keys: "U" },
];

export default function Tooltip01() {
  return (
    <TooltipProvider>
      <div aria-label="Snippet actions" className="inline-flex gap-1 rounded-lg border border-border bg-surface p-1 shadow-well" role="toolbar">
        {actions.map(({ hint, icon: Icon, keys }) => (
          <Tooltip key={hint}>
            <TooltipTrigger render={<Button aria-label={hint} size="icon" variant="ghost" />}>
              <Icon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent>
              {hint}
              <kbd className="ms-2 rounded border border-border px-1 font-[inherit] text-[0.625rem] text-muted-foreground">
                {keys}
              </kbd>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
