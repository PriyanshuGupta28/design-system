import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components";
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/blueprints/ui/timeline";

const releases = [
  { date: "Nov 3", id: 1, status: "Shipped", title: "v2.4 Search filters", variant: "success" },
  { date: "Nov 17", id: 2, status: "In review", title: "v2.5 Saved views", variant: "warning" },
  { date: "Dec 1", id: 3, status: "Planned", title: "v2.6 Shared folders", variant: "secondary" },
] as const;

export default function Timeline01() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Release plan</CardTitle>
      </CardHeader>
      <CardContent>
        <Timeline defaultValue={2}>
          {releases.map((item) => (
            <TimelineItem key={item.id} step={item.id}>
              <TimelineHeader>
                <TimelineSeparator />
                <TimelineDate>{item.date}</TimelineDate>
                <TimelineTitle>{item.title}</TimelineTitle>
                <TimelineIndicator />
              </TimelineHeader>
              <TimelineContent>
                <Badge variant={item.variant}>{item.status}</Badge>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  );
}
