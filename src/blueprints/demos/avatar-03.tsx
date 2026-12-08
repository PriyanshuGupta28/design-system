"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components";

const people = [
  { image: "/media/avatar-80-02.svg", initials: "SO", name: "Sela Okafor" },
  { image: "/media/avatar-80-03.svg", initials: "JC", name: "Joss Calder" },
  { image: "/media/avatar-80-04.svg", initials: "LB", name: "Lena Brandt" },
  { image: "/media/avatar-80-05.svg", initials: "RA", name: "Rafi Anders" },
];

export default function Avatar03() {
  const [chosen, setChosen] = useState<string[]>(["Joss Calder"]);

  const toggle = (name: string) =>
    setChosen((current) =>
      current.includes(name)
        ? current.filter((entry) => entry !== name)
        : [...current, name],
    );

  return (
    <div className="space-y-3 text-center">
      <div className="flex justify-center gap-2" role="group" aria-label="Assign reviewers">
        {people.map((person) => {
          const active = chosen.includes(person.name);
          return (
            <button
              aria-label={person.name}
              aria-pressed={active}
              className="rounded-full outline-none ring-2 ring-transparent ring-offset-2 ring-offset-background transition-[box-shadow,opacity] focus-visible:ring-ring aria-pressed:ring-foreground not-aria-pressed:opacity-60 hover:opacity-100"
              key={person.name}
              onClick={() => toggle(person.name)}
              type="button"
            >
              <Avatar size="md">
                <AvatarImage alt="" src={person.image} />
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="text-muted-foreground text-xs">
        {chosen.length === 0
          ? "No reviewers picked yet"
          : `${chosen.length} reviewer${chosen.length === 1 ? "" : "s"} picked`}
      </p>
    </div>
  );
}
