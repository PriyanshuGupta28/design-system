import type { Metadata } from "next";

import { NotFoundDiagram } from "./_components/not-found/not-found-diagram";
import { ButtonLink } from "@/components";
import { ArrowLeftIcon } from "@/icons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <NotFoundDiagram />
      <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">Page Not Found</h1>
      <p className="max-w-md text-pretty text-muted-foreground">
        The page you’re looking for doesn’t exist or may have been moved.
      </p>
      <ButtonLink href="/" leadingIcon={<ArrowLeftIcon />}>
        Back to Home
      </ButtonLink>
    </main>
  );
}
