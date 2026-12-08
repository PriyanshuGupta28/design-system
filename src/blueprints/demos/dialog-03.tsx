import {
  Badge,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components";
import { CheckCircleIcon } from "@/icons";

const summary = [
  { label: "Plan", value: "Studio, billed yearly" },
  { label: "Seats", value: "6 people" },
  { label: "Renews", value: "3 March" },
];

export default function Dialog03() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Finish upgrade</DialogTrigger>
      <DialogContent>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full bg-success/15 text-success"
          >
            <CheckCircleIcon className="size-5" />
          </span>
          <div>
            <DialogTitle>Upgrade complete</DialogTitle>
            <DialogDescription>
              Your workspace now has the new limits.
            </DialogDescription>
          </div>
        </div>
        <dl className="mt-5 divide-y divide-border rounded-lg border border-border text-sm">
          {summary.map((row) => (
            <div className="flex justify-between gap-4 px-3 py-2" key={row.label}>
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex items-center justify-between">
          <Badge variant="success">Active</Badge>
          <DialogClose render={<Button />}>Back to workspace</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
