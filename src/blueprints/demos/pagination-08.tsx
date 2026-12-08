import { Button } from "@/blueprints/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/blueprints/ui/pagination";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination08({
  currentPage,
  totalPages,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p aria-live="polite" className="grow text-muted-foreground text-sm">
        Viewing page <span className="text-foreground">{currentPage}</span> out of{" "}
        <span className="text-foreground">{totalPages}</span>
      </p>
      <Pagination className="w-auto">
        <PaginationContent className="gap-3">
          <PaginationItem>
            <Button
              aria-disabled={currentPage === 1 ? true : undefined}
              asChild
              className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
              role={currentPage === 1 ? "link" : undefined}
              variant="outline"
            >
              <a
                href={
                  currentPage === 1 ? undefined : `#/page/${currentPage - 1}`
                }
              >
                Back
              </a>
            </Button>
          </PaginationItem>
          <PaginationItem>
            <Button
              aria-disabled={currentPage === totalPages ? true : undefined}
              asChild
              className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
              role={currentPage === totalPages ? "link" : undefined}
              variant="outline"
            >
              <a
                href={
                  currentPage === totalPages
                    ? undefined
                    : `#/page/${currentPage + 1}`
                }
              >
                Forward
              </a>
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
