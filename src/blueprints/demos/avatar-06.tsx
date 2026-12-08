import { UserRoundIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/blueprints/ui/avatar";

export default function Avatar06() {
  return (
    <Avatar>
      <AvatarFallback>
        <UserRoundIcon aria-hidden="true" className="opacity-60" size={16} />
      </AvatarFallback>
    </Avatar>
  );
}
