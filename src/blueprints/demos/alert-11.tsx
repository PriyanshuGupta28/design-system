import { InfoIcon } from "lucide-react";

export default function Alert11() {
  return (
    <div className="rounded-md border border-blue-500/50 px-4 py-3 text-blue-600 dark:text-blue-400">
      <p className="text-sm">
        <InfoIcon
          aria-hidden="true"
          className="me-3 -mt-0.5 inline-flex opacity-60"
          size={16}
        />
        Heads up before you continue.
      </p>
    </div>
  );
}
