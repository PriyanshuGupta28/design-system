import { ChevronDownIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/blueprints/ui/avatar";
import { Button } from "@/blueprints/ui/button";

export default function Button31() {
  return (
    <Button className="h-auto p-0 hover:bg-transparent" variant="ghost">
      <Avatar>
        <AvatarImage alt="Member portrait" src="/media/avatar.svg" />
        <AvatarFallback>MH</AvatarFallback>
      </Avatar>
      <ChevronDownIcon aria-hidden="true" className="opacity-60" size={16} />
    </Button>
  );
}
