import {
  ChevronLeftIcon,
  HistoryIcon,
  MessageSquareText,
  UserRoundPlus,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/blueprints/ui/avatar";
import { Button } from "@/blueprints/ui/button";

export default function Other43() {
  return (
    <header className="border-b px-4 md:px-6">
      <div className="flex h-16 items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex items-center gap-2">
          <Button
            aria-label="Return"
            asChild
            className="size-8"
            size="icon"
            variant="ghost"
          >
            <a href="#">
              <ChevronLeftIcon />
            </a>
          </Button>
          <h1 className="font-medium text-sm">Basic UI</h1>
        </div>
        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* History button */}
          <Button
            aria-label="Past versions"
            className="size-8 rounded-full text-muted-foreground shadow-none"
            size="icon"
            variant="ghost"
          >
            <HistoryIcon aria-hidden="true" size={16} />
          </Button>
          {/* Comments button */}
          <Button
            aria-label="Keep a copy"
            className="size-8 rounded-full text-muted-foreground shadow-none"
            size="icon"
            variant="ghost"
          >
            <MessageSquareText aria-hidden="true" size={16} />
          </Button>
          {/* Invite someone */}
          <Button
            aria-label="Invite someone"
            className="size-8 rounded-full text-muted-foreground shadow-none"
            size="icon"
            variant="ghost"
          >
            <UserRoundPlus aria-hidden="true" size={16} />
          </Button>
          {/* Active now users */}
          <div className="ml-2 flex items-center gap-2">
            <div className="relative">
              <Avatar>
                <AvatarImage alt="Idris Vale" src="/media/avatar-80-07.svg" />
                <AvatarFallback>KK</AvatarFallback>
              </Avatar>
              <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background bg-emerald-500">
                <span className="sr-only">Active now</span>
              </span>
            </div>
            <div className="relative">
              <Avatar>
                <AvatarImage
                  alt="Tamsin Reyes"
                  src="/media/avatar-80-06.svg"
                />
                <AvatarFallback>KK</AvatarFallback>
              </Avatar>
              <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background bg-muted-foreground">
                <span className="sr-only">Active now</span>
              </span>
            </div>
            <div className="relative">
              <Avatar>
                <AvatarImage alt="Odette Marsh" src="/media/avatar-80-05.svg" />
                <AvatarFallback>KK</AvatarFallback>
              </Avatar>
              <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background bg-muted-foreground">
                <span className="sr-only">Active now</span>
              </span>
            </div>
            <Button
              className="flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground text-xs ring-background hover:bg-secondary hover:text-foreground"
              size="icon"
              variant="secondary"
            >
              +3
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
