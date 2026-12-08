import { Button } from "@/components";
import { AlertTriangleIcon } from "@/icons";

export default function Banner02() {
  return (
    <div
      className="flex flex-wrap items-center gap-3 rounded-lg border border-warning/40 bg-warning/20 px-4 py-3 text-foreground"
      role="status"
    >
      <AlertTriangleIcon aria-hidden="true" className="size-5 shrink-0" />
      <div className="min-w-48 grow basis-48 space-y-0.5">
        <p className="text-sm font-medium">Planned maintenance on Saturday</p>
        <p className="text-sm text-muted-foreground">
          Uploads will pause between 02:00 and 03:30 UTC while we move storage.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline">
          Status page
        </Button>
        <Button size="sm" variant="secondary">
          Got it
        </Button>
      </div>
    </div>
  );
}
