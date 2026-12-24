import type { PreludeEvent } from "./prelude-types";
import { ceremonyStart } from "./wedding-time";

export function eventDirectionsUrl(event: PreludeEvent): string | null {
  if (event.locationUrl) return event.locationUrl;
  if (!event.venue) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(event.venue)}`;
}

function calendarStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function eventCalendarTimes(event: PreludeEvent, time = event.time): { start: string; end: string } | null {
  const start = ceremonyStart(event.date, time);
  if (!start) return null;
  const end = new Date(start.getTime() + 3 * 3_600_000);
  return { start: calendarStamp(start), end: calendarStamp(end) };
}

export function eventCalendarUrl(event: PreludeEvent): string | null {
  const times = eventCalendarTimes(event, event.googleCalendarTime);
  if (!times) return null;
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} | Sai & Harshitha`,
    dates: `${times.start}/${times.end}`,
    location: event.venue,
    details: event.details,
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}

function calendarText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\r\n|[\r\n]/g, "\\n").replace(/[;,]/g, "\\$&");
}

function foldCalendarLine(line: string): string {
  const encoder = new TextEncoder();
  let bytes = 0;
  let folded = "";
  for (const character of line) {
    const length = encoder.encode(character).length;
    if (bytes + length > 75) {
      folded += "\r\n ";
      bytes = 1;
    }
    folded += character;
    bytes += length;
  }
  return folded;
}

export function eventAppleCalendarUrl(event: PreludeEvent): string | null {
  const times = eventCalendarTimes(event);
  if (!times) return null;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sai and Harshitha//Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${calendarText(event.id)}@saiandharshiwedding.in`,
    `DTSTAMP:${calendarStamp(new Date())}`,
    `DTSTART:${times.start}`,
    `DTEND:${times.end}`,
    `SUMMARY:${calendarText(`${event.title} | Sai & Harshitha`)}`,
    `LOCATION:${calendarText(event.venue)}`,
    `DESCRIPTION:${calendarText(event.details)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.map(foldCalendarLine).join("\r\n"))}`;
}
