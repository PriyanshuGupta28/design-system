import { useId } from "react";
import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Dialog16() {
  const id = useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Create account</Button>
      </DialogTrigger>
      <DialogContent>
        <div className="flex flex-col items-center gap-2">
          <div
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border"
          >
            <svg
              aria-hidden="true"
              className="stroke-zinc-800 dark:stroke-zinc-100"
              height="20"
              viewBox="0 0 32 32"
              width="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="16" cy="16" fill="none" r="12" strokeWidth="8" />
            </svg>
          </div>
          <DialogHeader>
            <DialogTitle className="sm:text-center">
              Join Fieldnote
            </DialogTitle>
            <DialogDescription className="sm:text-center">
              A few quick details and you are set.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form className="space-y-5">
          <div className="space-y-4">
            <div className="*:not-first:mt-2">
              <Label htmlFor={`${id}-name`}>Your name</Label>
              <Input
                id={`${id}-name`}
                placeholder="Maren Holt"
                required
                type="text"
              />
            </div>
            <div className="*:not-first:mt-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                placeholder="you@northwind.test"
                required
                type="email"
              />
            </div>
            <div className="*:not-first:mt-2">
              <Label htmlFor={`${id}-password`}>Passcode</Label>
              <Input
                id={`${id}-password`}
                placeholder="Type your password"
                required
                type="password"
              />
            </div>
          </div>
          <Button className="w-full" type="button">
            Create account
          </Button>
        </form>

        <div className="flex items-center gap-3 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          <span className="text-muted-foreground text-xs">or</span>
        </div>

        <Button variant="outline">Use your Google login</Button>

        <p className="text-center text-muted-foreground text-xs">
          Creating an account means you accept our{" "}
          <a className="underline hover:no-underline" href="#">
            Rules of use
          </a>
          .
        </p>
      </DialogContent>
    </Dialog>
  );
}
