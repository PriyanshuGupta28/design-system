import { QrCodeIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button47() {
  return (
    <div className="inline-flex divide-x divide-primary-foreground/30 rounded-md shadow-xs rtl:space-x-reverse">
      <Button
        aria-label="Scan code"
        className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10"
        size="icon"
      >
        <QrCodeIcon aria-hidden="true" size={16} />
      </Button>
      <Button className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10">
        Log on
      </Button>
    </div>
  );
}
