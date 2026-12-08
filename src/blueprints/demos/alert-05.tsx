import { TriangleAlert } from "lucide-react";

export default function Alert05() {
  return (
    <div className="rounded-md border border-amber-500/50 px-4 py-3 text-amber-600">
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
