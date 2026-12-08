"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components";

const notes = [
  "Sketch the onboarding flow",
  "Trim the footer links",
  "Rename the staging bucket",
  "Draft the changelog entry",
  "Check contrast on dark cards",
  "Archive the old survey",
  "Pair on the import bug",
  "Update the team calendar",
  "Tidy the icon folder",
];
const PER_PAGE = 3;

export default function Pagination02() {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(notes.length / PER_PAGE);
  const slice = notes.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const go = (n: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (n >= 1 && n <= pages) setPage(n);
  };

  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        <ul className="divide-y divide-border text-sm">
          {slice.map((n) => (
            <li className="py-2" key={n}>{n}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="justify-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={go(page - 1)} />
            </PaginationItem>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <PaginationItem key={n}>
                <PaginationLink href="#" isActive={n === page} onClick={go(n)}>
                  {n}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="#" onClick={go(page + 1)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardFooter>
    </Card>
  );
}
