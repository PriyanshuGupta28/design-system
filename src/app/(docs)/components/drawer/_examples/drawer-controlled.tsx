"use client";

import Link from "next/link";
import { useState } from "react";

import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components";
import { CloseIcon, MenuIcon } from "@/icons";

const LINKS = [
  { href: "/components/dialog", label: "Dialog" },
  { href: "/components/popover", label: "Popover" },
  { href: "/components/tooltip", label: "Tooltip" },
];

/** A navigation drawer that closes when a link is chosen. */
export function DrawerControlledExample() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer side="left" open={open} onOpenChange={setOpen}>
      <DrawerTrigger render={<Button variant="outline" size="icon" />} aria-label="Open navigation">
        <MenuIcon className="size-5" />
      </DrawerTrigger>
      <DrawerContent className="gap-4 p-4">
        <div className="flex items-center justify-between">
          <DrawerTitle>Components</DrawerTitle>
          <DrawerClose render={<Button variant="ghost" size="icon" />} aria-label="Close navigation">
            <CloseIcon className="size-5" />
          </DrawerClose>
        </div>
        <nav aria-label="Components">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm hover:bg-muted"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
