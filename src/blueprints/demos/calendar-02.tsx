"use client";

import { differenceInCalendarDays, format } from "date-fns";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/blueprints/ui/calendar";
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components";

export default function Calendar02() {
  const [range, setRange] = useState<DateRange | undefined>();
  const nights =
    range?.from && range?.to ? differenceInCalendarDays(range.to, range.from) : 0;

  return (
    <Card className="w-fit">
      <CardHeader>
        <CardTitle>Plan your stay</CardTitle>
        <CardDescription>Select an arrival day, then a departure day.</CardDescription>
      </CardHeader>
      <CardContent>
        <Calendar
          disabled={{ before: new Date() }}
          mode="range"
          onSelect={setRange}
          selected={range}
        />
      </CardContent>
      <CardFooter className="justify-between gap-4">
        <div className="text-sm">
          {range?.from ? (
            <span>
              {format(range.from, "d MMM")}
              {range.to ? ` to ${format(range.to, "d MMM")}` : " onward"}
            </span>
          ) : (
            <span className="text-muted-foreground">Nothing chosen yet</span>
          )}
          {nights > 0 ? (
            <Badge className="ms-2" variant="success">
              {nights} {nights === 1 ? "night" : "nights"}
            </Badge>
          ) : null}
        </div>
        <Button disabled={!range} onClick={() => setRange(undefined)} size="sm" variant="outline">
          Clear
        </Button>
      </CardFooter>
    </Card>
  );
}
