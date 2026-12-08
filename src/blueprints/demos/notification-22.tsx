"use client";

import { useToast } from "@/blueprints/hooks/use-toast";
import { Button } from "@/blueprints/ui/button";
import { ToastAction } from "@/blueprints/ui/toast";

export default function Notification22() {
  const { toast } = useToast();

  return (
    <Button
      onClick={() => {
        toast({
          action: <ToastAction altText="Retry">Retry</ToastAction>,
          description: "The server did not respond in time.",
          title: "We could not save your changes.",
        });
      }}
      variant="outline"
    >
      Open toast
    </Button>
  );
}
