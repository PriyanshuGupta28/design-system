"use client";

import { toast } from "sonner";
import { Button } from "@/blueprints/ui/button";

export default function Notification24() {
  return (
    <Button
      onClick={() => {
        toast("Your export is ready.", {
          action: {
            label: "Take back",
            onClick: () => console.log("Undo"),
          },
          description: "The file is waiting in your downloads.",
        });
      }}
      variant="outline"
    >
      Open sonner
    </Button>
  );
}
