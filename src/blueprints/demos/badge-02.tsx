import { Badge } from "@/components";

const counters = [
  { count: 12, label: "Open" },
  { count: 48, label: "Resolved" },
  { count: 3, label: "Blocked" },
];

export default function Badge02() {
  return (
    <ul aria-label="Ticket totals" className="flex flex-wrap items-center gap-2">
      {counters.map((item) => (
        <li key={item.label}>
          <Badge className="gap-0 overflow-hidden p-0" variant="outline">
            <span className="px-2.5 py-0.5">{item.label}</span>
            <span className="border-border border-s bg-muted px-2 py-0.5 text-muted-foreground tabular-nums">
              {item.count}
            </span>
          </Badge>
        </li>
      ))}
    </ul>
  );
}
