"use client";

import {
  Button,
  ToastList,
  ToastProvider,
  ToastViewport,
  useToastManager,
} from "@/components";

function ToastButtons() {
  const toastManager = useToastManager();

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toastManager.add({
            title: "Draft saved",
            description: "You can come back to it any time.",
          })
        }
      >
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toastManager.add({
            type: "success",
            title: "Payment received",
            description: "Your invoice has been paid.",
          })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toastManager.add({
            type: "warning",
            title: "Storage almost full",
            description: "You've used 90% of your quota.",
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toastManager.add({
            type: "danger",
            title: "Upload failed",
            description: "Check your connection and try again.",
            priority: "high",
          })
        }
      >
        Danger
      </Button>
    </div>
  );
}

export function ToastTypesExample() {
  return (
    <ToastProvider>
      <ToastButtons />
      <ToastViewport>
        <ToastList />
      </ToastViewport>
    </ToastProvider>
  );
}
