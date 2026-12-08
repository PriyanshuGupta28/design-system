"use client";

import { addDays, addWeeks, format, isSameDay, startOfWeek } from "date-fns";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "@/components";

export default function Calendar01() {
  const today = new Date();
  const [weekStart, setWeekStart] = useState(() =>
    startOfWeek(today, { weekStartsOn: 1 }),
  );
  const [selected, setSelected] = useState<Date>(today);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-sm">
          {format(weekStart, "d MMM")} - {format(addDays(weekStart, 6), "d MMM")}
        </CardTitle>
        <div className="flex gap-1">
          <Button
            aria-label="Previous week"
            onClick={() => setWeekStart((d) => addWeeks(d, -1))}
            size="sm"
            variant="ghost"
          >
            <ChevronLeftIcon aria-hidden="true" size={16} />
          </Button>
          <Button
            aria-label="Next week"
            onClick={() => setWeekStart((d) => addWeeks(d, 1))}
            size="sm"
            variant="ghost"
          >
            <ChevronRightIcon aria-hidden="true" size={16} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-7 gap-1" role="group" aria-label="Days of the week">
          {days.map((day) => {
            const active = isSameDay(day, selected);
            return (
              <button
                aria-pressed={active}
                className={`flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-xs outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 ${
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted"
                }`}
                key={day.toISOString()}
                onClick={() => setSelected(day)}
                type="button"
              >
                <span>{format(day, "EEEEE")}</span>
                <span className="font-medium text-sm">{format(day, "d")}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{format(selected, "EEEE, d MMMM")}</span>
          {isSameDay(selected, today) ? <Badge variant="secondary">Today</Badge> : null}
        </div>
      </CardContent>
    </Card>
  );
}
