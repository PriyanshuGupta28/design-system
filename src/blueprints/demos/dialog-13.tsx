import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Dialog13() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Comments</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tell us what you think</DialogTitle>
          <DialogDescription>
            Browse our{" "}
            <a className="text-foreground hover:underline" href="#">
              video guides
            </a>
            , read the Fieldnote{" "}
            <a className="text-foreground hover:underline" href="#">
              handbook
            </a>
            , or visit our{" "}
            <a className="text-foreground hover:underline" href="#">
              forum
            </a>{" "}
            to ask other users.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-5">
          <Textarea
            aria-label="Share thoughts"
            id="feedback"
            placeholder="What could Fieldnote do better?"
          />
          <div className="flex flex-col sm:flex-row sm:justify-end">
            <Button type="button">Share thoughts</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
