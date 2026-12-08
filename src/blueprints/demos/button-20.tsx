import { SparklesIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button20() {
  return (
    <Button variant="outline">
      Surprise
      <SparklesIcon aria-hidden="true" className="-me-1 opacity-60" size={16} />
    </Button>
  );
}
