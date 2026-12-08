import { useId } from "react";
import { Button } from "@/blueprints/ui/button";
import { Checkbox } from "@/blueprints/ui/checkbox";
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

export default function Dialog17() {
  const id = useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Log in</Button>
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
            <DialogTitle className="sm:text-center">Good to see you again</DialogTitle>
            <DialogDescription className="sm:text-center">
              Use your details below to open your account.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form className="space-y-5">
          <div className="space-y-4">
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
          <div className="flex justify-between gap-2">
            <div className="flex items-center gap-2">
              <Checkbox id={`${id}-remember`} />
              <Label
                className="font-normal text-muted-foreground"
                htmlFor={`${id}-remember`}
              >
                Keep me signed in
              </Label>
            </div>
            <a className="text-sm underline hover:no-underline" href="#">
              Lost your passcode?
            </a>
          </div>
          <Button className="w-full" type="button">
            Log in
          </Button>
        </form>

        <div className="flex items-center gap-3 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          <span className="text-muted-foreground text-xs">or</span>
        </div>

        <Button variant="outline">Log in via Google</Button>
      </DialogContent>
    </Dialog>
  );
}
