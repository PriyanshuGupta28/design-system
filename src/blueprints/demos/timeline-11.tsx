import {
  Timeline,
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
    id: 1,
    title: "Planning Session",
  },
  {
    date: "Sep 9, 2025",
    id: 2,
    title: "Prototype Round",
  },
  {
    date: "Sep 23, 2025",
    id: 3,
    title: "Build Stretch",
  },
  {
    date: "Oct 7, 2025",
    id: 4,
    title: "Checks & Release",
  },
  {
    date: "Oct 21, 2025",
    id: 5,
    title: "Team Walkthroughs",
  },
  {
    date: "Nov 4, 2025",
    id: 6,
    title: "Final Handoff",
  },
];

export default function Timeline11() {
  return (
    <Timeline defaultValue={3}>
      {items.map((item) => (
        <TimelineItem
          className="w-[calc(50%-1.5rem)] odd:ms-auto even:text-right even:group-data-[orientation=vertical]/timeline:ms-0 even:group-data-[orientation=vertical]/timeline:me-8 even:group-data-[orientation=vertical]/timeline:[&_[data-slot=timeline-indicator]]:-right-6 even:group-data-[orientation=vertical]/timeline:[&_[data-slot=timeline-indicator]]:left-auto even:group-data-[orientation=vertical]/timeline:[&_[data-slot=timeline-indicator]]:translate-x-1/2 even:group-data-[orientation=vertical]/timeline:[&_[data-slot=timeline-separator]]:-right-6 even:group-data-[orientation=vertical]/timeline:[&_[data-slot=timeline-separator]]:left-auto even:group-data-[orientation=vertical]/timeline:[&_[data-slot=timeline-separator]]:translate-x-1/2"
          key={item.id}
          step={item.id}
        >
          <TimelineHeader>
            <TimelineSeparator />
            <TimelineDate>{item.date}</TimelineDate>
            <TimelineTitle>{item.title}</TimelineTitle>
            <TimelineIndicator />
          </TimelineHeader>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
