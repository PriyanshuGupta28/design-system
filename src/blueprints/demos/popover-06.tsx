"use client";

import { BellIcon } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/blueprints/ui/badge";
import { Button } from "@/blueprints/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/blueprints/ui/popover";

const initialNotifications = [
  {
    action: "asked for your review of",
    id: 1,
    image: "/media/avatar-80-01.svg",
    target: "Change #42: Invoice export",
    timestamp: "10 minutes ago",
    unread: true,
    user: "Jonas Reiter",
  },
  {
    action: "passed along",
    id: 2,
    image: "/media/avatar-80-02.svg",
    target: "Shared icon set",
    timestamp: "35 minutes ago",
    unread: true,
    user: "Lena Okafor",
  },
  {
    action: "gave you",
    id: 3,
    image: "/media/avatar-80-03.svg",
    target: "the billing sync task",
    timestamp: "3 hours ago",
    unread: false,
    user: "Oskar Lindqvist",
  },
  {
    action: "answered your note on",
    id: 4,
    image: "/media/avatar-80-04.svg",
    target: "Sign-in journey",
    timestamp: "9 hours ago",
    unread: false,
    user: "Sana Mirza",
  },
  {
    action: "left a note on",
    id: 5,
    image: "/media/avatar-80-05.svg",
    target: "Home screen refresh",
    timestamp: "yesterday",
    unread: false,
    user: "Elio Navarro",
  },
  {
    action: "tagged you in",
    id: 6,
    image: "/media/avatar-80-06.svg",
    target: "Fieldnote link preview image",
    timestamp: "last week",
    unread: false,
    user: "Dara Whitlock",
  },
];

function Dot({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      height="6"
      viewBox="0 0 6 6"
      width="6"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="3" cy="3" r="3" />
    </svg>
  );
}

export default function Popover06() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        unread: false,
      })),
    );
  };

  const handleNotificationClick = (id: number) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification,
      ),
    );
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          aria-label="Show updates"
          className="relative"
          size="icon"
          variant="outline"
        >
          <BellIcon aria-hidden="true" size={16} />
          {unreadCount > 0 && (
            <Badge className="absolute -top-5 left-full ml-3 min-w-5 -translate-x-1/2 px-1">
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-1">
        <div className="flex items-baseline justify-between gap-4 px-3 py-2">
          <div className="font-semibold text-sm">Updates</div>
          {unreadCount > 0 && (
            <button
              className="font-medium text-xs hover:underline"
              onClick={handleMarkAllAsRead}
              type="button"
            >
              Clear unread
            </button>
          )}
        </div>
        <div
          aria-orientation="horizontal"
          className="-mx-1 my-1 h-px bg-border"
          role="separator"
          tabIndex={-1}
        />
        {notifications.map((notification) => (
          <div
            className="rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
            key={notification.id}
          >
            <div className="relative flex items-start gap-3 pe-3">
              <img
                alt={notification.user}
                className="size-9 rounded-md"
                height={32}
                src={notification.image}
                width={32}
              />
              <div className="flex-1 space-y-1">
                <button
                  className="text-left text-foreground/80 after:absolute after:inset-0"
                  onClick={() => handleNotificationClick(notification.id)}
                  type="button"
                >
                  <span className="font-medium text-foreground hover:underline">
                    {notification.user}
                  </span>{" "}
                  {notification.action}{" "}
                  <span className="font-medium text-foreground hover:underline">
                    {notification.target}
                  </span>
                  .
                </button>
                <div className="text-muted-foreground text-xs">
                  {notification.timestamp}
                </div>
              </div>
              {notification.unread && (
                <div className="absolute end-0 self-center">
                  <Dot />
                </div>
              )}
            </div>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}
