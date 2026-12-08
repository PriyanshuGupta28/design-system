import { CheckIcon, RefreshCcwIcon } from "lucide-react";
import { useId } from "react";
import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";
import { Label } from "@/blueprints/ui/label";
import { RadioGroup, RadioGroupItem } from "@/blueprints/ui/radio-group";

export default function Dialog21() {
  const id = useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Switch plan</Button>
      </DialogTrigger>
      <DialogContent>
        <div className="mb-2 flex flex-col gap-2">
          <div
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border"
          >
            <RefreshCcwIcon className="opacity-80" size={16} />
          </div>
          <DialogHeader>
            <DialogTitle className="text-left">Switch your plan</DialogTitle>
            <DialogDescription className="text-left">
              Choose the plan that suits you.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form className="space-y-5">
          <RadioGroup className="gap-2" defaultValue="2">
            {/* Radio card #1 */}
            <div className="relative flex w-full items-center gap-2 rounded-md border border-input px-4 py-3 shadow-xs outline-none has-data-checked:border-primary/50 has-data-checked:bg-accent">
              <RadioGroupItem
                aria-describedby={`${id}-1-description`}
                className="order-1 after:absolute after:inset-0"
                id={`${id}-1`}
                value="1"
              />
              <div className="grid grow gap-1">
                <Label htmlFor={`${id}-1`}>Lite</Label>
                <p
                  className="text-muted-foreground text-xs"
                  id={`${id}-1-description`}
                >
                  $5 per seat/month
                </p>
              </div>
            </div>
            {/* Radio card #2 */}
            <div className="relative flex w-full items-center gap-2 rounded-md border border-input px-4 py-3 shadow-xs outline-none has-data-checked:border-primary/50 has-data-checked:bg-accent">
              <RadioGroupItem
                aria-describedby={`${id}-2-description`}
                className="order-1 after:absolute after:inset-0"
                id={`${id}-2`}
                value="2"
              />
              <div className="grid grow gap-1">
                <Label htmlFor={`${id}-2`}>Plus</Label>
                <p
                  className="text-muted-foreground text-xs"
                  id={`${id}-2-description`}
                >
                  $16 per seat/month
                </p>
              </div>
            </div>
            {/* Radio card #3 */}
            <div className="relative flex w-full items-center gap-2 rounded-md border border-input px-4 py-3 shadow-xs outline-none has-data-checked:border-primary/50 has-data-checked:bg-accent">
              <RadioGroupItem
                aria-describedby={`${id}-3-description`}
                className="order-1 after:absolute after:inset-0"
                id={`${id}-3`}
                value="3"
              />
              <div className="grid grow gap-1">
                <Label htmlFor={`${id}-3`}>Max</Label>
                <p
                  className="text-muted-foreground text-xs"
                  id={`${id}-3-description`}
                >
                  $28 per seat/month
                </p>
              </div>
            </div>
          </RadioGroup>

          <div className="space-y-3">
            <p>
              <strong className="font-medium text-sm">What you get:</strong>
            </p>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li className="flex gap-2">
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                  size={16}
                />
                Start as many projects as you need.
              </li>
              <li className="flex gap-2">
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                  size={16}
                />
                Export without branding.
              </li>
              <li className="flex gap-2">
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                  size={16}
                />
                Invite any number of editors and readers.
              </li>
              <li className="flex gap-2">
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                  size={16}
                />
                Store files without a cap.
              </li>
              <li className="flex gap-2">
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                  size={16}
                />
                Money back within 7 days.
              </li>
              <li className="flex gap-2">
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                  size={16}
                />
                Fine-grained access control.
              </li>
            </ul>
          </div>

          <div className="grid gap-2">
            <Button className="w-full" type="button">
              Switch plan
            </Button>
            <DialogClose asChild>
              <Button className="w-full" type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
