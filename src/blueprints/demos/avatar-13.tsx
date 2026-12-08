import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/blueprints/ui/avatar";
import { Badge } from "@/blueprints/ui/badge";

export default function Avatar13() {
  return (
    <div className="relative">
      <Avatar className="rounded-md">
        <AvatarImage alt="Maren Holt" src="/media/avatar-80-07.svg" />
        <AvatarFallback>MH</AvatarFallback>
      </Avatar>
      <Badge className="absolute -top-2 left-full min-w-5 -translate-x-3 border-background px-1">
        6
      </Badge>
    </div>
  );
}
