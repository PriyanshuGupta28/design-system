import { TriangleAlert } from "lucide-react";

export default function Alert05() {
  return (
    <div className="rounded-md border border-warning/50 px-4 py-3 text-amber-700 dark:text-warning">
      <p className="text-sm">
        <TriangleAlert
          aria-hidden="true"
          className="me-3 -mt-0.5 inline-flex opacity-60"
          size={16}
        />
        A few details are still blank.
      </p>
    </div>
  );
}
