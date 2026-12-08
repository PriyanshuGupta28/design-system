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
    description: "Scope agreed.",
    id: 1,
    title: "Planning Session",
  },
  {
    date: "Sep 9, 2025",
    description: "Sketches finished.",
    id: 2,
    title: "Prototype Round",
  },
  {
    date: "Sep 23, 2025",
    description: "Service work.",
    id: 3,
    title: "Build Stretch",
  },
  {
    date: "Oct 7, 2025",
    description: "Speed tuning.",
    id: 4,
    title: "Checks & Release",
  },
];

export default function Timeline15() {
  return (
    <Timeline defaultValue={3} orientation="horizontal">
      {items.map((item) => (
        <TimelineItem
          className="group-data-[orientation=horizontal]/timeline:mt-0"
          key={item.id}
          step={item.id}
        >
          <TimelineHeader>
            <TimelineSeparator className="group-data-[orientation=horizontal]/timeline:top-8" />
            <TimelineDate className="mb-10">{item.date}</TimelineDate>
            <TimelineTitle>{item.title}</TimelineTitle>
            <TimelineIndicator className="group-data-[orientation=horizontal]/timeline:top-8" />
          </TimelineHeader>
          <TimelineContent>{item.description}</TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
