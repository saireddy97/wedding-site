import type { PreludeEvent } from "./prelude-types";
import { ceremonyStart } from "./wedding-time";

export function eventDirectionsUrl(event: PreludeEvent): string | null {
  if (event.locationUrl) return event.locationUrl;
  if (!event.venue) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(event.venue)}`;
}

export function eventCalendarUrl(event: PreludeEvent): string | null {
  const start = ceremonyStart(event.date, event.time);
  if (!start) return null;
  const end = new Date(start.getTime() + 3 * 3_600_000);
  const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} | Sai & Harshitha`,
    dates: `${stamp(start)}/${stamp(end)}`,
    location: event.venue,
    details: event.details,
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}
