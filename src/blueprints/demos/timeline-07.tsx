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
    date: "18 minutes ago",
    description:
      "Opened change #342 with the new search filter. Waiting on a reviewer.",
    id: 1,
    title: "Change Opened",
  },
  {
    date: "12 minutes ago",
    description:
      "Automated build started. Unit tests and style checks are running.",
    id: 2,
    title: "Build Started",
  },
  {
    date: "6 minutes ago",
    description:
      "Reviewer left notes. Small fixes needed to error messages and docs.",
    id: 3,
    title: "Reviewer Notes",
  },
  {
    description:
      "Applied the requested fixes and pushed them. Waiting for sign-off.",
    id: 4,
    title: "Fixes Pushed",
  },
];

export default function Timeline07() {
  return (
    <Timeline defaultValue={3}>
      {items.map((item) => (
        <TimelineItem key={item.id} step={item.id}>
          <TimelineHeader>
            <TimelineSeparator />
            <TimelineTitle className="-mt-0.5">{item.title}</TimelineTitle>
            <TimelineIndicator />
          </TimelineHeader>
          <TimelineContent>
            {item.description}
            <TimelineDate className="mt-2 mb-0">{item.date}</TimelineDate>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
