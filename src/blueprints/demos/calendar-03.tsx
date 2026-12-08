"use client";

import { addDays } from "date-fns";
import { useId, useState } from "react";
import { Calendar } from "@/blueprints/ui/calendar";
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, Switch } from "@/components";

export default function Calendar03() {
  const id = useId();
  const today = new Date();
  const [date, setDate] = useState<Date | undefined>();
  const [skipWeekends, setSkipWeekends] = useState(true);
  const booked = [addDays(today, 3), addDays(today, 4), addDays(today, 9)];

  return (
    <Card className="w-fit">
      <CardHeader>
        <CardTitle>Studio availability</CardTitle>
        <CardDescription>Struck-through days are already taken.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Calendar
          disabled={[
            { before: today },
            ...booked,
            ...(skipWeekends ? [{ dayOfWeek: [0, 6] }] : []),
          ]}
          mode="single"
          onSelect={setDate}
          selected={date}
        />
        <div className="flex items-center justify-between gap-4 border-border border-t pt-3">
          <label className="flex items-center gap-2 text-sm" htmlFor={id}>
            <Switch checked={skipWeekends} id={id} onCheckedChange={setSkipWeekends} />
            Weekdays only
          </label>
          <Badge variant={date ? "success" : "secondary"}>{date ? "Day chosen" : "No day chosen"}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
