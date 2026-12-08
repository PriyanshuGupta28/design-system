"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Card,
  CardContent,
} from "@/components";

const steps = [
  {
    body: "Pick a name, choose a colour theme and invite the first teammate. Nothing here is permanent, so you can change it later.",
    id: "workspace",
    title: "Set up the workspace",
  },
  {
    body: "Drop in a spreadsheet or connect a folder. We read the headers and suggest how each column should be treated.",
    id: "import",
    title: "Bring in your data",
  },
  {
    body: "Turn on weekly summaries and a short alert when something needs a decision. You decide who receives what.",
    id: "alerts",
    title: "Choose your alerts",
  },
];

export default function Accordion01() {
  const [open, setOpen] = useState<string[]>(["import"]);

  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">Getting started</p>
          <Badge variant="secondary">
            {open.length} of {steps.length} open
          </Badge>
        </div>
        <Accordion
          multiple
          onValueChange={(value) => setOpen(value as string[])}
          value={open}
        >
          {steps.map((step) => (
            <AccordionItem key={step.id} value={step.id}>
              <AccordionTrigger className="py-3">{step.title}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {step.body}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
