"use client";

import { useState } from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Switch,
} from "@/components";

const options = [
  {
    description: "Show your name next to comments you leave.",
    id: "name",
    label: "Display my name",
  },
  {
    description: "Let teammates see when you were last active.",
    id: "presence",
    label: "Share activity status",
  },
  {
    description: "Allow anonymous usage data to help us improve.",
    id: "usage",
    label: "Send usage data",
  },
];

export default function Dialog01() {
  const [values, setValues] = useState<Record<string, boolean>>({
    name: true,
    presence: false,
    usage: false,
  });

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Privacy settings
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Privacy settings</DialogTitle>
        <DialogDescription>
          Decide what other people can see about you.
        </DialogDescription>
        <ul className="mt-4 flex flex-col gap-4">
          {options.map((option) => (
            <li key={option.id}>
              <label className="flex items-start justify-between gap-4 text-sm">
                <span className="flex flex-col gap-0.5">
                  <span className="font-medium">{option.label}</span>
                  <span className="text-muted-foreground">
                    {option.description}
                  </span>
                </span>
                <Switch
                  checked={values[option.id]}
                  onCheckedChange={(checked) =>
                    setValues((prev) => ({ ...prev, [option.id]: checked }))
                  }
                />
              </label>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-end gap-2">
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
