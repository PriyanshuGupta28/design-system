import { Badge } from "@/components";

const stats = [
  { delta: "+12%", label: "Active readers", trend: "success", value: "8,420" },
  { delta: "-3%", label: "Average session", trend: "danger", value: "6m 12s" },
  { delta: "Steady", label: "Open drafts", trend: "secondary", value: "37" },
] as const;

export default function Other02() {
  return (
    <dl className="grid w-full max-w-md gap-3">
      {stats.map((stat) => (
        <div
          className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3 shadow-well"
          key={stat.label}
        >
          <div className="min-w-0">
            <dt className="text-muted-foreground text-sm">{stat.label}</dt>
            <dd className="mt-0.5 font-semibold text-2xl tabular-nums">{stat.value}</dd>
          </div>
          <Badge variant={stat.trend}>{stat.delta}</Badge>
        </div>
      ))}
    </dl>
  );
}
