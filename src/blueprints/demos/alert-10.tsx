import { InfoIcon } from "lucide-react";

export default function Alert10() {
  return (
    <div className="rounded-md border px-4 py-3">
      <p className="text-sm">
        <InfoIcon
          aria-hidden="true"
          className="me-3 -mt-0.5 inline-flex text-blue-500"
          size={16}
        />
        Heads up before you continue.
      </p>
    </div>
  );
}
