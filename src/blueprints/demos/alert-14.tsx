import { CircleAlertIcon } from "lucide-react";

export default function Alert14() {
  return (
    <div className="rounded-md border px-4 py-3">
      <div className="flex gap-3">
        <CircleAlertIcon
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-red-500 opacity-60"
          size={16}
        />
        <div className="grow space-y-1">
          <p className="font-medium text-sm">
            Choose a stronger password:
          </p>
          <ul className="list-inside list-disc text-muted-foreground text-sm">
            <li>At least 8 characters long</li>
            <li>Add one symbol such as ! or #</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
