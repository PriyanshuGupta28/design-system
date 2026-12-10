import { CircleCheckIcon } from "lucide-react";

export default function Alert08() {
  return (
    <div className="rounded-md border border-border px-4 py-3">
      <p className="text-sm">
        <CircleCheckIcon
          aria-hidden="true"
          className="me-3 -mt-0.5 inline-flex text-success"
          size={16}
        />
        All done and saved.
      </p>
    </div>
  );
}
