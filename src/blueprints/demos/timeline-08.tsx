import { CheckIcon } from "lucide-react";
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

const items = [
  {
    date: "Sep 2, 2025",
    description:
      "The group met to agree on scope. Key checkpoints and ownership were set.",
    id: 1,
    title: "Planning Session",
  },
  {
    date: "Sep 9, 2025",
    description:
      "Sketches and screen mockups were finished. Reviewer notes were folded in.",
    id: 2,
    title: "Prototype Round",
  },
  {
    date: "Sep 23, 2025",
    description:
      "Service endpoints and interface pieces are being built side by side.",
    id: 3,
    title: "Build Stretch",
  },
  {
    date: "Oct 7, 2025",
    description:
      "Bug sweeps, speed tuning and release preparation are under way.",
    id: 4,
    title: "Checks & Release",
  },
];

export default function Timeline08() {
  return (
    <Timeline defaultValue={3}>
      {items.map((item) => (
        <TimelineItem
          className="group-data-[orientation=vertical]/timeline:ms-10"
          key={item.id}
          step={item.id}
        >
          <TimelineHeader>
            <TimelineSeparator className="group-data-[orientation=vertical]/timeline:-left-7 group-data-[orientation=vertical]/timeline:h-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=vertical]/timeline:translate-y-6.5" />
            <TimelineDate>{item.date}</TimelineDate>
            <TimelineTitle>{item.title}</TimelineTitle>
            <TimelineIndicator className="flex size-6 items-center justify-center group-data-[orientation=vertical]/timeline:-left-7 group-data-completed/timeline-item:border-none group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground">
              <CheckIcon
                className="group-not-data-completed/timeline-item:hidden"
                size={16}
              />
            </TimelineIndicator>
          </TimelineHeader>
          <TimelineContent>{item.description}</TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
