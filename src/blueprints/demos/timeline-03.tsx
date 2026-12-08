import { Badge } from "@/components";
import { Timeline, TimelineContent, TimelineDate, TimelineItem } from "@/blueprints/ui/timeline";

const events = [
  { id: 1, level: "Info", text: "Weekly digest sent to 1,204 readers.", time: "09:40", variant: "secondary" },
  { id: 2, level: "Warning", text: "Image resizing is slower than usual.", time: "09:12", variant: "warning" },
  { id: 3, level: "Error", text: "Webhook to Fieldnote returned a timeout.", time: "08:57", variant: "danger" },
  { id: 4, level: "Success", text: "Search index rebuilt in 42 seconds.", time: "08:30", variant: "success" },
] as const;

export default function Timeline03() {
  return (
    <Timeline aria-label="Service events" className="w-full max-w-md divide-y divide-border rounded-lg border border-border bg-surface shadow-well">
      {events.map((event) => (
        <TimelineItem className="m-0! flex-row items-start gap-3 px-4! py-3!" key={event.id} step={event.id}>
          <Badge className="mt-0.5 w-16" variant={event.variant}>
            {event.level}
          </Badge>
          <TimelineContent className="text-foreground">
            {event.text}
            <TimelineDate className="mt-1 mb-0">Today, {event.time}</TimelineDate>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
