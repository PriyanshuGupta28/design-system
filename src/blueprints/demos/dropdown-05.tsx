import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/blueprints/ui/dropdown-menu";

export default function Dropdown05() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Matches button width
          <ChevronDownIcon
            aria-hidden="true"
            className="-me-1 opacity-60"
            size={16}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-(--radix-dropdown-menu-trigger-width)">
        <DropdownMenuItem>Choice A</DropdownMenuItem>
        <DropdownMenuItem>Choice B</DropdownMenuItem>
        <DropdownMenuItem>Choice C</DropdownMenuItem>
        <DropdownMenuItem>Choice D</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
