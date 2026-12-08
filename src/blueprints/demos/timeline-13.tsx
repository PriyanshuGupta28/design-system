import {
  BookOpenIcon,
  type LucideIcon,
  MessageCircleIcon,
  PencilIcon,
  PlusIcon,
} from "lucide-react";
import {
  Timeline,
  TimelineContent,
  TimelineItem,
} from "@/blueprints/ui/timeline";

const items: {
  id: number;
  user: string;
  image: string;
  action: ActionType;
  date: Date;
}[] = [
  {
    action: "post",
    date: new Date(Date.now() - 59000), // 59 seconds ago
    id: 1,
    image: "/media/avatar-40-02.svg",
    user: "Ivo",
  },
  {
    action: "reply",
    date: new Date(Date.now() - 180000), // 3 minutes ago
    id: 2,
    image: "/media/avatar-40-02.svg",
    user: "Ivo",
  },
  {
    action: "edit",
    date: new Date(Date.now() - 300000), // 5 minutes ago
    id: 3,
    image: "/media/avatar-40-02.svg",
    user: "Ivo",
  },
  {
    action: "create",
    date: new Date(Date.now() - 600000), // 10 minutes ago
    id: 4,
    image: "/media/avatar-40-02.svg",
    user: "Ivo",
  },
];

type ActionType = "post" | "reply" | "edit" | "create";

function getActionIcon(action: ActionType): LucideIcon {
  const icons: Record<ActionType, LucideIcon> = {
    create: PlusIcon,
    edit: PencilIcon,
    post: BookOpenIcon,
    reply: MessageCircleIcon,
  };
  return icons[action];
}

function getActionText(action: ActionType): string {
  const texts: Record<ActionType, string> = {
    create: "started a new workspace",
    edit: "revised an entry",
    post: "published an entry",
    reply: "answered a note",
  };
  return texts[action];
}

function getRelativeTimeString(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return `${diffInSeconds} sec ago`;
  }
  if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} ${minutes === 1 ? "min" : "mins"} back`;
  }
  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} ${hours === 1 ? "hr" : "hrs"} back`;
  }
  const days = Math.floor(diffInSeconds / 86400);
  return `${days} ${days === 1 ? "day" : "days"} back`;
}

export default function Timeline13() {
  return (
    <div className="space-y-3">
      <div className="font-medium text-muted-foreground text-xs">Recent</div>
      <Timeline>
        {items.map((item) => {
          const ActionIcon = getActionIcon(item.action);
          return (
            <TimelineItem
              className="m-0! flex-row items-center gap-3 py-2.5!"
              key={item.id}
              step={item.id}
            >
              <ActionIcon className="text-muted-foreground/80" size={16} />
              <img
                alt={item.user}
                className="size-6 rounded-full"
                src={item.image}
              />
              <TimelineContent className="text-foreground">
                <a className="font-medium hover:underline" href="#">
                  {item.user}
                </a>
                <span className="font-normal">
                  {" "}
                  {getActionText(item.action)}{" "}
                  <a className="hover:underline" href="#">
                    {getRelativeTimeString(item.date)}
                  </a>
                </span>
              </TimelineContent>
            </TimelineItem>
          );
        })}
      </Timeline>
    </div>
  );
}
