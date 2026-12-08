import { CheckIcon } from "lucide-react";
import { Badge } from "@/blueprints/ui/badge";

export default function Badge10() {
  return (
    <Badge className="gap-1" variant="outline">
      <CheckIcon aria-hidden="true" className="text-emerald-500" size={12} />
      Verified
    </Badge>
  );
}
