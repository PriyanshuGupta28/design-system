import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components";

const channels = [
  { name: "Stable", note: "Reaches everyone", status: "Live", variant: "success" },
  { name: "Preview", note: "Opt-in testers", status: "Rolling out", variant: "warning" },
  { name: "Nightly", note: "Internal only", status: "Paused", variant: "secondary" },
  { name: "Legacy", note: "Security fixes", status: "Retiring", variant: "danger" },
] as const;

export default function Badge01() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Release channels</CardTitle>
        <CardDescription>Where each build is available right now.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-border">
          {channels.map((channel) => (
            <li className="flex items-center justify-between gap-3 py-2.5" key={channel.name}>
              <div>
                <p className="font-medium text-foreground text-sm">{channel.name}</p>
                <p className="text-muted-foreground text-xs">{channel.note}</p>
              </div>
              <Badge variant={channel.variant}>{channel.status}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
