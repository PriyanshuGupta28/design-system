import { Button } from "@/components";

export default function Button03() {
  return (
    <div
      aria-label="Tone choices"
      className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-4 shadow-well"
      role="group"
    >
      <p className="font-medium text-sm">Remove this workspace?</p>
      <p className="text-muted-foreground text-sm">
        Its notes and members will be gone for good.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="danger">
          Remove
        </Button>
        <Button size="sm" variant="outline">
          Keep it
        </Button>
        <Button size="sm" variant="link">
          Learn more
        </Button>
      </div>
    </div>
  );
}
