import { ArrowRightIcon, TriangleAlert } from "lucide-react";

export default function Alert13() {
  return (
    <div className="rounded-md border border-warning/50 px-4 py-3 text-amber-700 dark:text-warning">
      <div className="flex gap-3">
        <TriangleAlert
          aria-hidden="true"
          className="mt-0.5 shrink-0 opacity-60"
          size={16}
        />
        <div className="flex grow justify-between gap-3">
          <p className="text-sm">A few details are still blank.</p>
          <a className="group whitespace-nowrap font-medium text-sm" href="#">
            Review
            <ArrowRightIcon
              aria-hidden="true"
              className="ms-1 -mt-0.5 inline-flex opacity-60 transition-transform group-hover:translate-x-0.5"
              size={16}
            />
          </a>
        </div>
      </div>
    </div>
  );
}
