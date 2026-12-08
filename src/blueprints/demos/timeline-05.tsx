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

export default function Timeline05() {
  return (
    <Timeline defaultValue={3}>
      {items.map((item) => (
        <TimelineItem
          className="sm:group-data-[orientation=vertical]/timeline:ms-32"
          key={item.id}
          step={item.id}
        >
          <TimelineHeader>
            <TimelineSeparator />
            <TimelineDate className="sm:group-data-[orientation=vertical]/timeline:absolute sm:group-data-[orientation=vertical]/timeline:-left-32 sm:group-data-[orientation=vertical]/timeline:w-20 sm:group-data-[orientation=vertical]/timeline:text-right">
              {item.date}
            </TimelineDate>
            <TimelineTitle className="sm:-mt-0.5">{item.title}</TimelineTitle>
            <TimelineIndicator />
          </TimelineHeader>
          <TimelineContent>{item.description}</TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
