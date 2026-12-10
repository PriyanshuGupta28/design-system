import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";
import { Label } from "@/blueprints/ui/label";
import { RadioGroup, RadioGroupItem } from "@/blueprints/ui/radio-group";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Dialog14() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Score</Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Help us get better
          </DialogTitle>
        </DialogHeader>
        <div className="px-6 py-4">
          <form className="space-y-5">
            <div className="space-y-4">
              <div>
                <fieldset className="space-y-4">
                  <legend className="font-semibold text-foreground text-lg leading-none">
                    How did setting up your account go?
                  </legend>
                  <RadioGroup className="flex-row! gap-0 -space-x-px rounded-md shadow-xs">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                      <label
                        className="relative flex size-9 flex-1 cursor-pointer flex-col items-center justify-center gap-3 border border-input text-center text-sm outline-none transition-[color,box-shadow] first:rounded-s-md last:rounded-e-md has-data-checked:z-10 has-data-disabled:cursor-not-allowed has-data-checked:border-primary/50 has-focus-visible:border-ring has-data-disabled:opacity-50 has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                        key={number}
                      >
                        <RadioGroupItem
                          className="sr-only after:absolute after:inset-0"
                          id={`radio-17-r${number}`}
                          value={number.toString()}
                        />
                        {number}
                      </label>
                    ))}
                  </RadioGroup>
                </fieldset>
                <div className="mt-2 flex justify-between text-muted-foreground text-xs">
                  <p>Effortless</p>
                  <p>Frustrating</p>
                </div>
              </div>

              <div className="*:not-first:mt-2">
                <Label>What led to that score?</Label>
                <Textarea
                  aria-label="Share thoughts"
                  id="feedback"
                  placeholder="What could Fieldnote do better?"
                />
              </div>
            </div>
            <Button className="w-full" type="button">
              Share thoughts
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
