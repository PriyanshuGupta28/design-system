import { CircleAlertIcon } from "lucide-react";

export default function Alert15() {
  return (
    <div className="rounded-md border border-red-500/50 px-4 py-3 text-red-600">
      <div className="flex gap-3">
        <CircleAlertIcon
          aria-hidden="true"
          className="mt-0.5 shrink-0 opacity-60"
          size={16}
        />
        <div className="grow space-y-1">
          <p className="font-medium text-sm">
            Choose a stronger password:
          </p>
          <ul className="list-inside list-disc text-sm opacity-80">
            <li>At least 8 characters long</li>
            <li>Add one symbol such as ! or #</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
