"use client";

import { useState } from "react";
import { Checkbox, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components";

const PEOPLE = [
  { id: "a", name: "Maren Holt", role: "Editor" },
  { id: "b", name: "Tomas Weiss", role: "Designer" },
  { id: "c", name: "Ines Okafor", role: "Producer" },
  { id: "d", name: "Kofi Lindqvist", role: "Writer" },
];

export default function Table02() {
  const [picked, setPicked] = useState<string[]>(["b"]);
  const allPicked = picked.length === PEOPLE.length;
  const somePicked = picked.length > 0 && !allPicked;

  return (
    <div className="w-full max-w-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox
                aria-label="Pick every person"
                checked={allPicked}
                indeterminate={somePicked}
                onCheckedChange={(next) =>
                  setPicked(next ? PEOPLE.map((p) => p.id) : [])
                }
              />
            </TableHead>
            <TableHead>Person</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PEOPLE.map((person) => (
            <TableRow data-state={picked.includes(person.id) ? "selected" : undefined} key={person.id}>
              <TableCell>
                <Checkbox
                  aria-label={`Pick ${person.name}`}
                  checked={picked.includes(person.id)}
                  onCheckedChange={(next) =>
                    setPicked((prev) =>
                      next ? [...prev, person.id] : prev.filter((id) => id !== person.id),
                    )
                  }
                />
              </TableCell>
              <TableCell className="font-medium">{person.name}</TableCell>
              <TableCell className="text-muted-foreground">{person.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p aria-live="polite" className="mt-3 text-muted-foreground text-sm">
        {picked.length} of {PEOPLE.length} picked
      </p>
    </div>
  );
}
