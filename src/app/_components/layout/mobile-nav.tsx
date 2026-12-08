"use client";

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

import { SITE } from "../../_config/site";
import { DocsNav } from "./docs-nav";
import { MainNav } from "./main-nav";

/** Below `lg`: the docs sidebar moves into a left drawer. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Drawer side="left" open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={<Button variant="ghost" size="icon" className="lg:hidden" />}
        aria-label="Open navigation"
      >
        <MenuIcon className="size-5" />
      </DrawerTrigger>
      <DrawerContent className="gap-6 p-4">
        <div className="flex items-center justify-between">
          <DrawerTitle>{SITE.name}</DrawerTitle>
          <DrawerClose
            render={<Button variant="ghost" size="icon" />}
            aria-label="Close navigation"
          >
            <CloseIcon className="size-5" />
          </DrawerClose>
        </div>
        <MainNav onNavigate={close} className="md:hidden" />
        <DocsNav onNavigate={close} />
      </DrawerContent>
    </Drawer>
  );
}
