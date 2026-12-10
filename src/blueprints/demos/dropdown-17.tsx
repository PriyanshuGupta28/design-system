import {
  Heading1Icon,
  Heading2Icon,
  MinusIcon,
  PlusIcon,
  TextQuoteIcon,
  TypeIcon,
} from "lucide-react";
import { Button } from "@/blueprints/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/blueprints/ui/dropdown-menu";

export default function Dropdown17() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Open insert menu"
          className="rounded-full shadow-none"
          size="icon"
          variant="ghost"
        >
          <PlusIcon aria-hidden="true" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="pb-2">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Insert</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuItem>
          <div
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-md border bg-background"
          >
            <TypeIcon className="opacity-60" size={16} />
          </div>
          <div>
            <div className="font-medium text-sm">Paragraph</div>
            <div className="text-muted-foreground text-xs">
              Begin with ordinary prose
            </div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <div
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-md border bg-background"
          >
            <TextQuoteIcon className="opacity-60" size={16} />
          </div>
          <div>
            <div className="font-medium text-sm">Pull quote</div>
            <div className="text-muted-foreground text-xs">Highlight a quotation</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <div
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-md border bg-background"
          >
            <MinusIcon className="opacity-60" size={16} />
          </div>
          <div>
            <div className="font-medium text-sm">Rule</div>
            <div className="text-muted-foreground text-xs">
              Separate sections with a line
            </div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <div
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-md border bg-background"
          >
            <Heading1Icon className="opacity-60" size={16} />
          </div>
          <div>
            <div className="font-medium text-sm">Title</div>
            <div className="text-muted-foreground text-xs">
              Large top-level title
            </div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <div
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-md border bg-background"
          >
            <Heading2Icon className="opacity-60" size={16} />
          </div>
          <div>
            <div className="font-medium text-sm">Subtitle</div>
            <div className="text-muted-foreground text-xs">
              Smaller title for a section
            </div>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
