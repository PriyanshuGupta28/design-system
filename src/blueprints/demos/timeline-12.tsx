import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineItem,
} from "@/blueprints/ui/timeline";

const items = [
  {
    date: new Date("2024-01-09T10:55:00"),
    description: "Nightly snapshot finished without problems.",
    id: 1,
  },
  {
    date: new Date("2024-01-09T10:50:00"),
    description:
      "Sign-in service restarted after a settings change.",
    id: 2,
  },
  {
    date: new Date("2024-01-09T10:45:00"),
    description: "Heads up: worker node-03 is running hot on CPU.",
    id: 3,
  },
  {
    date: new Date("2024-01-09T10:40:00"),
    description: "Release started for api-service v2.1.0.",
    id: 4,
  },
];

export default function Timeline12() {
  return (
    <Timeline className="divide-y rounded-lg border">
      {items.map((item) => (
        <TimelineItem className="m-0! px-4! py-3!" key={item.id} step={item.id}>
          <TimelineContent className="text-foreground">
            {item.description}
            <TimelineDate className="mt-1">
              {item.date.toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}{" "}
              at{" "}
              {item.date.toLocaleTimeString("en-US", {
                hour: "numeric",
                hour12: true,
                minute: "2-digit",
              })}
            </TimelineDate>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
