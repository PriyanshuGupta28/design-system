"use client";

import { addDays, setHours, setMinutes, subDays } from "date-fns";
import { useState } from "react";
import {
  type CalendarEvent,
  EventCalendar,
} from "@/blueprints/demos/event-calendar";

// Sample events data with hardcoded times
const sampleEvents: CalendarEvent[] = [
  {
    allDay: true,
    color: "sky",
    description: "Roadmap session for the coming year",
    end: subDays(new Date(), 23), // 23 days before today
    id: "1",
    location: "Harbor Hall",
    start: subDays(new Date(), 24), // 24 days before today
    title: "Yearly Roadmap",
  },
  {
    color: "amber",
    description: "Hand over the finished files",
    end: setMinutes(setHours(subDays(new Date(), 9), 15), 30), // 3:30 PM, 9 days before
    id: "2",
    location: "Studio",
    start: setMinutes(setHours(subDays(new Date(), 9), 13), 0), // 1:00 PM, 9 days before
    title: "Handover Day",
  },
  {
    allDay: true,
    color: "orange",
    description: "Roadmap session for the coming year",
    end: subDays(new Date(), 13), // 13 days before today
    id: "3",
    location: "Harbor Hall",
    start: subDays(new Date(), 13), // 13 days before today
    title: "Season Spend Check",
  },
  {
    color: "sky",
    description: "Short weekly catch-up",
    end: setMinutes(setHours(new Date(), 11), 0), // 11:00 AM today
    id: "4",
    location: "Room Juniper",
    start: setMinutes(setHours(new Date(), 10), 0), // 10:00 AM today
    title: "Crew Catch-up",
  },
  {
    color: "emerald",
    description: "Talk through the new brief",
    end: setMinutes(setHours(addDays(new Date(), 1), 13), 15), // 1:15 PM, 1 day from now
    id: "5",
    location: "Tidewater Cafe",
    start: setMinutes(setHours(addDays(new Date(), 1), 12), 0), // 12:00 PM, 1 day from now
    title: "Lunch with Maren",
  },
  {
    allDay: true,
    color: "violet",
    description: "Fresh release day",
    end: addDays(new Date(), 6), // 6 days from now
    id: "6",
    start: addDays(new Date(), 3), // 3 days from now
    title: "Release Day",
  },
  {
    color: "rose",
    description: "Chat about prospective partners",
    end: setMinutes(setHours(addDays(new Date(), 5), 14), 45), // 2:45 PM, 5 days from now
    id: "7",
    location: "Tidewater Cafe",
    start: setMinutes(setHours(addDays(new Date(), 4), 14), 30), // 2:30 PM, 4 days from now
    title: "Partner Summit",
  },
  {
    color: "orange",
    description: "Short weekly catch-up",
    end: setMinutes(setHours(addDays(new Date(), 5), 10), 30), // 10:30 AM, 5 days from now
    id: "8",
    location: "Room Juniper",
    start: setMinutes(setHours(addDays(new Date(), 5), 9), 0), // 9:00 AM, 5 days from now
    title: "Crew Catch-up",
  },
  {
    color: "sky",
    description: "Short weekly catch-up",
    end: setMinutes(setHours(addDays(new Date(), 5), 15), 30), // 3:30 PM, 5 days from now
    id: "9",
    location: "Room Juniper",
    start: setMinutes(setHours(addDays(new Date(), 5), 14), 0), // 2:00 PM, 5 days from now
    title: "Read agreements",
  },
  {
    color: "amber",
    description: "Short weekly catch-up",
    end: setMinutes(setHours(addDays(new Date(), 5), 11), 0), // 11:00 AM, 5 days from now
    id: "10",
    location: "Room Juniper",
    start: setMinutes(setHours(addDays(new Date(), 5), 9), 45), // 9:45 AM, 5 days from now
    title: "Crew Catch-up",
  },
  {
    color: "emerald",
    description: "Season outreach planning",
    end: setMinutes(setHours(addDays(new Date(), 9), 15), 30), // 3:30 PM, 9 days from now
    id: "11",
    location: "Outreach Desk",
    start: setMinutes(setHours(addDays(new Date(), 9), 10), 0), // 10:00 AM, 9 days from now
    title: "Outreach Plan Session",
  },
  {
    allDay: true,
    color: "sky",
    description: "Walkthrough of the year's numbers",
    end: addDays(new Date(), 17), // 17 days from now
    id: "12",
    location: "Lakeside Forum",
    start: addDays(new Date(), 17), // 17 days from now
    title: "Yearly Owners Gathering",
  },
  {
    color: "rose",
    description: "Idea swap for upcoming features",
    end: setMinutes(setHours(addDays(new Date(), 27), 17), 0), // 5:00 PM, 27 days from now
    id: "13",
    location: "Workshop Loft",
    start: setMinutes(setHours(addDays(new Date(), 26), 9), 0), // 9:00 AM, 26 days from now
    title: "Build Planning Workshop",
  },
];

export default function Calendar33() {
  const [events, setEvents] = useState<CalendarEvent[]>(sampleEvents);

  const handleEventAdd = (event: CalendarEvent) => {
    setEvents([...events, event]);
  };

  const handleEventUpdate = (updatedEvent: CalendarEvent) => {
    setEvents(
      events.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event,
      ),
    );
  };

  const handleEventDelete = (eventId: string) => {
    setEvents(events.filter((event) => event.id !== eventId));
  };

  return (
    <EventCalendar
      events={events}
      onEventAdd={handleEventAdd}
      onEventDelete={handleEventDelete}
      onEventUpdate={handleEventUpdate}
    />
  );
}
