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
    action: "raised a question",
    date: "18 minutes ago",
    description:
      "The new icon set looks cut off on smaller screens. Anyone seen this?",
    id: 1,
    image: "/media/avatar-40-01.svg",
    title: "Maren Holt",
  },
  {
    action: "replied to",
    date: "12 minutes ago",
    description:
      "Same here, Maren. The icons clip once the window gets narrow.",
    id: 2,
    image: "/media/avatar-40-02.svg",
    title: "Joel Ferris",
  },
  {
    action: "handed you",
    date: "6 minutes ago",
    description:
      "The clipped icons need an owner. Could you look into it?",
    id: 3,
    image: "/media/avatar-40-03.svg",
    title: "Priya Nanda",
  },
  {
    action: "resolved the thread",
    date: "1 minute ago",
    description: "A fix is in. Please have a look when you can.",
    id: 4,
    image: "/media/avatar-40-05.svg",
    title: "Tomas Reyes",
  },
];

export default function Timeline10() {
  return (
    <Timeline>
      {items.map((item) => (
        <TimelineItem
          className="group-data-[orientation=vertical]/timeline:ms-10 group-data-[orientation=vertical]/timeline:not-last:pb-8"
          key={item.id}
          step={item.id}
        >
          <TimelineHeader>
            <TimelineSeparator className="group-data-[orientation=vertical]/timeline:-left-7 group-data-[orientation=vertical]/timeline:h-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=vertical]/timeline:translate-y-6.5" />
            <TimelineTitle className="mt-0.5">
              {item.title}{" "}
              <span className="font-normal text-muted-foreground text-sm">
                {item.action}
              </span>
            </TimelineTitle>
            <TimelineIndicator className="flex size-6 items-center justify-center border-none bg-primary/10 group-data-[orientation=vertical]/timeline:-left-7 group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground">
              <img
                alt={item.title}
                className="size-6 rounded-full"
                src={item.image}
              />
            </TimelineIndicator>
          </TimelineHeader>
          <TimelineContent className="mt-2 rounded-lg border px-4 py-3 text-foreground">
            {item.description}
            <TimelineDate className="mt-1 mb-0">{item.date}</TimelineDate>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
