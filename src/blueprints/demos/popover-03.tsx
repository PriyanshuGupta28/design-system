import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components";
import { InfoIcon } from "@/icons";

export default function Popover03() {
  return (
    <p className="flex items-center gap-1.5 text-sm">
      Retention period
      <Popover>
        <PopoverTrigger
          aria-label="About the retention period"
          className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <InfoIcon className="size-4" />
        </PopoverTrigger>
        <PopoverContent className="w-64" side="top">
          <PopoverTitle>How long we keep files</PopoverTitle>
          <PopoverDescription>
            Deleted items stay recoverable for 30 days, then they are removed
            for good.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </p>
  );
}
