import {
  BoltIcon,
  ChevronDownIcon,
  CopyPlusIcon,
  FilesIcon,
  Layers2Icon,
} from "lucide-react";
import { Button } from "@/blueprints/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/blueprints/ui/dropdown-menu";

export default function Dropdown06() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Actions with icons
          <ChevronDownIcon
            aria-hidden="true"
            className="-me-1 opacity-60"
            size={16}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <CopyPlusIcon aria-hidden="true" className="opacity-60" size={16} />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem>
          <BoltIcon aria-hidden="true" className="opacity-60" size={16} />
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Layers2Icon aria-hidden="true" className="opacity-60" size={16} />
          Bundle
        </DropdownMenuItem>
        <DropdownMenuItem>
          <FilesIcon aria-hidden="true" className="opacity-60" size={16} />
          Mirror
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
