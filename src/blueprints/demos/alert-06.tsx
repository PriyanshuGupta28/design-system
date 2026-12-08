import { CircleAlert } from "lucide-react";

export default function Alert06() {
  return (
    <div className="rounded-md border px-4 py-3">
      <p className="text-sm">
        <CircleAlert
          aria-hidden="true"
          className="me-3 -mt-0.5 inline-flex text-red-500"
          size={16}
        />
        That did not go through.
      </p>
    </div>
  );
}
