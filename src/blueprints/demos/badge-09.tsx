import { Badge } from "@/blueprints/ui/badge";

export default function Badge09() {
  return (
    <Badge className="items-baseline gap-1.5">
      Inbox
      <span className="font-medium text-[0.625rem] text-primary-foreground/60">
        28
      </span>
    </Badge>
  );
}
