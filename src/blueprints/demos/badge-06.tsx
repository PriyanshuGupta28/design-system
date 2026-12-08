import { ZapIcon } from "lucide-react";
import { Badge } from "@/blueprints/ui/badge";

export default function Badge06() {
  return (
    <Badge>
      <ZapIcon aria-hidden="true" className="-ms-0.5 opacity-60" size={12} />
      Boost
    </Badge>
  );
}
