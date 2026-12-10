"use client";

import { useTheme } from "@/hooks";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { preference } = useTheme();

  return (
    <Sonner
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--color-popover)",
          "--normal-border": "var(--color-border)",
          "--normal-text": "var(--color-popover-foreground)",
        } as React.CSSProperties
      }
      theme={preference ?? "system"}
      toastOptions={{
        classNames: {
          description: "text-muted-foreground!",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
