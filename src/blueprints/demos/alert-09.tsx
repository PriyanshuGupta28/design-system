import { CircleCheckIcon } from "lucide-react";

export default function Alert09() {
  return (
    <div className="rounded-md border border-success/50 px-4 py-3 text-success">
      <p className="text-sm">
        <CircleCheckIcon
          aria-hidden="true"
          className="me-3 -mt-0.5 inline-flex opacity-60"
          size={16}
        />
        All done and saved.
      </p>
    </div>
  );
}
