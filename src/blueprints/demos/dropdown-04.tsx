import { EllipsisIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/blueprints/ui/dropdown-menu";

export default function Dropdown04() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Open row actions"
          className="rounded-full shadow-none"
          size="icon"
          variant="ghost"
        >
          <EllipsisIcon aria-hidden="true" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Choice A</DropdownMenuItem>
        <DropdownMenuItem>Choice B</DropdownMenuItem>
        <DropdownMenuItem>Choice C</DropdownMenuItem>
        <DropdownMenuItem>Choice D</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
