import { GitCompare, GitFork, GitMerge, GitPullRequest } from "lucide-react";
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
      "Copied the project to start a separate line of work.",
    icon: GitFork,
    id: 1,
    title: "Project Copied",
  },
  {
    date: "12 minutes ago",
    description:
      "Opened change #342 with the new search filter. Waiting on a reviewer.",
    icon: GitPullRequest,
    id: 2,
    title: "Change Opened",
  },
  {
    date: "6 minutes ago",
    description:
      "Reviewer left notes. Small fixes needed to error messages and docs.",
    icon: GitCompare,
    id: 3,
    title: "Diff Reviewed",
  },
  {
    description:
      "Folded the work into the main line. Ready to ship.",
    icon: GitMerge,
    id: 4,
    title: "Work Merged",
  },
];

export default function Timeline09() {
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
            <TimelineTitle className="mt-0.5">{item.title}</TimelineTitle>
            <TimelineIndicator className="flex size-6 items-center justify-center border-none bg-primary/10 group-data-[orientation=vertical]/timeline:-left-7 group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground">
              <item.icon size={14} />
            </TimelineIndicator>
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
