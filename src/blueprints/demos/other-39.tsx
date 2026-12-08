import { BotMessageSquareIcon, MessageCircleDashedIcon } from "lucide-react";
import UserMenu from "@/blueprints/demos/navbar-components/user-menu";
import { Button } from "@/blueprints/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Other39() {
  return (
    <header className="border-b px-4 md:px-6">
      <div className="flex h-16 items-center justify-between gap-4">
        {/* Left side */}
        <div>
          <Select aria-label="Pick an assistant" defaultValue="orion-alpha-45">
            <SelectTrigger className="**:data-desc:hidden [&>svg]:shrink-0 [&>svg]:text-muted-foreground/80">
              <BotMessageSquareIcon aria-hidden="true" size={16} />
              <SelectValue placeholder="Pick an assistant" />
            </SelectTrigger>
            <SelectContent className="[&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8">
              <SelectGroup>
                <SelectLabel className="ps-2">Models</SelectLabel>
                <SelectItem value="orion-alpha-45">
                  Lumen Prime 2
                  <span
                    className="mt-1 block text-muted-foreground text-xs"
                    data-desc
                  >
                    A steady mix of speed and imagination
                  </span>
                </SelectItem>
                <SelectItem value="orion-code-4">
                  Lumen Craft
                  <span
                    className="mt-1 block text-muted-foreground text-xs"
                    data-desc
                  >
                    Tuned for writing and reading code
                  </span>
                </SelectItem>
                <SelectItem value="nova-chat-4">
                  Fieldnote Talk
                  <span
                    className="mt-1 block text-muted-foreground text-xs"
                    data-desc
                  >
                    Great at relaxed, flowing dialogue
                  </span>
                </SelectItem>
                <SelectItem value="galaxy-max-4">
                  Harbor Deep
                  <span
                    className="mt-1 block text-muted-foreground text-xs"
                    data-desc
                  >
                    Our strongest option for hard problems
                  </span>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* Right side: Actions */}
        <div className="flex items-center justify-end gap-2">
          {/* Layout button */}
          <Button
            aria-label="Private session"
            className="size-8 rounded-full text-muted-foreground shadow-none"
            size="icon"
            variant="ghost"
          >
            <MessageCircleDashedIcon aria-hidden="true" size={16} />
          </Button>
          {/* User menu */}
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
