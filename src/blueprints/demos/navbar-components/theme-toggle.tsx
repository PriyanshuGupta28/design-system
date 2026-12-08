"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";
import { Toggle } from "@/blueprints/ui/toggle";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<string>("light");

  return (
    <div>
      <Toggle
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="group size-8 rounded-full border-none text-muted-foreground shadow-none data-pressed:bg-transparent data-pressed:text-muted-foreground data-pressed:hover:bg-muted data-pressed:hover:text-foreground"
        onPressedChange={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
        pressed={theme === "dark"}
        variant="outline"
      >
        {/* Note: After dark mode implementation, rely on dark: prefix rather than group-data-pressed: */}
        <MoonIcon
          aria-hidden="true"
          className="shrink-0 scale-0 opacity-0 transition-all group-data-pressed:scale-100 group-data-pressed:opacity-100"
          size={16}
        />
        <SunIcon
          aria-hidden="true"
          className="absolute shrink-0 scale-100 opacity-100 transition-all group-data-pressed:scale-0 group-data-pressed:opacity-0"
          size={16}
        />
      </Toggle>
    </div>
  );
}
