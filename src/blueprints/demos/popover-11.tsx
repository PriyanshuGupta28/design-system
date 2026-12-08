import { Button } from "@/blueprints/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/blueprints/ui/popover";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Popover11() {
  return (
    <div className="flex flex-col gap-4">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Comments</Button>
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <h2 className="mb-2 font-semibold text-sm">Tell us what you think</h2>
          <form className="space-y-3">
            <Textarea
              aria-label="Share thoughts"
              id="feedback"
              placeholder="What would make this kit better for you?"
            />
            <div className="flex flex-col sm:flex-row sm:justify-end">
              <Button size="sm">Share thoughts</Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
