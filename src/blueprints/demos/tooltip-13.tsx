import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/blueprints/ui/hover-card";

export default function Tooltip13() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a
          aria-label="Your account"
          className="inline-flex shrink-0 overflow-hidden rounded-full outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
          href="#"
        >
          <img
            alt="Portrait"
            height={40}
            src="/media/avatar-40-04.svg"
            width={40}
          />
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-[340px]">
        <div className="flex items-start gap-3">
          <img
            alt="Portrait"
            className="shrink-0 rounded-full"
            height={40}
            src="/media/avatar-40-04.svg"
            width={40}
          />
          <div className="space-y-1">
            <p className="font-medium text-sm">@fieldnote_studio</p>
            <p className="text-muted-foreground text-sm">
              Small studio making calm, readable interfaces for everyday tools.
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
