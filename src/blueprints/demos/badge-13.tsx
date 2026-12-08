import { Badge } from "@/blueprints/ui/badge";

export default function Badge13() {
  return (
    <Badge className="gap-1.5" variant="outline">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-red-500" />
      Failed
    </Badge>
  );
}
