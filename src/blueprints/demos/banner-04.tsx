import { Button } from "@/blueprints/ui/button";

export default function Banner04() {
  return (
    // To make the notification fixed, add classes like `fixed bottom-4 inset-x-4` to the container element.
    <div className="z-50 rounded-md border bg-background px-4 py-3 shadow-lg">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <p className="text-sm">
          This site stores small files on your device to remember settings,
          measure traffic, and tailor what you see.
        </p>
        <div className="flex gap-2 max-md:flex-wrap">
          <Button size="sm">Allow all</Button>
          <Button size="sm" variant="outline">
            No thanks
          </Button>
        </div>
      </div>
    </div>
  );
}
