"use client";

import { useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
} from "@/components";
import { CheckIcon, CopyIcon } from "@/icons";

export default function Breadcrumb02() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex w-full max-w-lg items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-2 shadow-well">
      <Breadcrumb aria-label="Document location">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Notes</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Weekly review</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Button
        aria-label={copied ? "Link copied" : "Copy link to this page"}
        onClick={() => setCopied(true)}
        onBlur={() => setCopied(false)}
        size="icon"
        variant="ghost"
      >
        {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      </Button>
    </div>
  );
}
