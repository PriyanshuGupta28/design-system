"use client";

import { useState } from "react";
import { Checkbox } from "@/components";

const files = ["Brief.pdf", "Moodboard.fig", "Budget.xlsx"];

export default function Checkbox02() {
  const [picked, setPicked] = useState<string[]>(["Brief.pdf"]);

  const all = picked.length === files.length;
  const some = picked.length > 0 && !all;

  return (
    <div className="w-full max-w-xs space-y-2">
      <label className="flex items-center gap-2 font-medium text-foreground text-sm">
        <Checkbox
          checked={all}
          indeterminate={some}
          onCheckedChange={(checked) => setPicked(checked ? [...files] : [])}
        />
        Select every file
      </label>
      <div className="ms-6 grid gap-2 border-border border-s ps-4">
        {files.map((file) => (
          <label className="flex items-center gap-2 text-sm" key={file}>
            <Checkbox
              checked={picked.includes(file)}
              onCheckedChange={(checked) =>
                setPicked((current) =>
                  checked
                    ? [...current, file]
                    : current.filter((entry) => entry !== file),
                )
              }
            />
            {file}
          </label>
        ))}
      </div>
      <p aria-live="polite" className="text-muted-foreground text-xs">
        {picked.length} of {files.length} files ready to share
      </p>
    </div>
  );
}
