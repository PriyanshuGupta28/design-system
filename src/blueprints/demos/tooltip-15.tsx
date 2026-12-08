import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/blueprints/ui/hover-card";

export default function Tooltip15() {
  return (
    <div className="max-w-md text-sm">
      <HoverCard>
        <HoverCardTrigger asChild>
          <a className="flex size-16 overflow-hidden rounded-md" href="#">
            <img
              alt="Cover"
              className="size-full object-cover"
              height={216}
              src="/media/dialog-content.svg"
              width={382}
            />
          </a>
        </HoverCardTrigger>
        <HoverCardContent className="w-[320px]" showArrow>
          <div className="space-y-3">
            <div className="space-y-1">
              <h2 className="font-semibold">
                Growing a Shared Interface Kit, Step by Step
              </h2>
              <p className="text-muted-foreground text-sm">
                A walk through structuring reusable parts, naming them
                well, and letting themes change without rewrites.
              </p>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-xs">
              <span>6 min read</span>
              <span>·</span>
              <span>Revised last week</span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
