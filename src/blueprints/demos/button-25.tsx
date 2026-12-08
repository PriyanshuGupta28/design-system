import { Button } from "@/blueprints/ui/button";

export default function Button25() {
  return (
    <div className="inline-flex items-center gap-2">
      <Button variant="ghost">Discard</Button>
      <Button>Keep</Button>
    </div>
  );
}
