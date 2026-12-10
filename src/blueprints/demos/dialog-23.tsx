"use client";

import { ArrowRightIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";

export default function Dialog23() {
  const [step, setStep] = useState(1);

  const stepContent = [
    {
      description:
        "Explore a set of parts made to speed up the way your team builds screens.",
      title: "Welcome to Fieldnote",
    },
    {
      description:
        "Every piece can be tuned to your needs and follows current web standards.",
      title: "Flexible building blocks",
    },
    {
      description:
        "Start putting together polished interfaces with our full library.",
      title: "Time to begin",
    },
    {
      description:
        "Browse the handbook and community notes to get the most out of Fieldnote.",
      title: "Find help",
    },
  ];

  const totalSteps = stepContent.length;

  const handleContinue = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) setStep(1);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">Welcome tour</Button>
      </DialogTrigger>
      <DialogContent className="gap-0 p-0 [&>button:last-child]:bg-black/50 [&>button:last-child]:text-white [&>button:last-child]:hover:bg-black/70 [&>button:last-child]:hover:text-white">
        <div className="p-2">
          <img
            alt="Welcome tour illustration"
            className="w-full rounded-md"
            height={216}
            src="/media/dialog-content.svg"
            width={382}
          />
        </div>
        <div className="space-y-6 px-6 pt-3 pb-6">
          <DialogHeader>
            <DialogTitle>{stepContent[step - 1].title}</DialogTitle>
            <DialogDescription>
              {stepContent[step - 1].description}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex justify-center space-x-1.5 max-sm:order-1">
              {[...Array(totalSteps)].map((_, index) => (
                <div
                  className={cn(
                    "size-1.5 rounded-full bg-primary",
                    index + 1 === step ? "bg-primary" : "opacity-20",
                  )}
                  key={String(index)}
                />
              ))}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="ghost">
                  Not now
                </Button>
              </DialogClose>
              {step < totalSteps ? (
                <Button
                  className="group"
                  onClick={handleContinue}
                  type="button"
                >
                  Continue
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="-me-1 opacity-60 transition-transform group-hover:translate-x-0.5"
                    size={16}
                  />
                </Button>
              ) : (
                <DialogClose asChild>
                  <Button type="button">Go ahead</Button>
                </DialogClose>
              )}
            </DialogFooter>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
