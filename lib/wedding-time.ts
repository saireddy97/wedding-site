export function ceremonyStart(date?: string | null, time?: string): Date | null {
  const match = time?.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?(?:\s*IST)?$/i);
  if (!date || !match) return null;

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const meridiem = match[3]?.toUpperCase();
  if (minute > 59 || (meridiem ? hour < 1 || hour > 12 : hour > 23)) return null;

  const hour24 = meridiem ? hour % 12 + (meridiem === "PM" ? 12 : 0) : hour;
  const start = new Date(`${date}T${String(hour24).padStart(2, "0")}:${match[2]}:00+05:30`);
  return Number.isFinite(start.getTime()) ? start : null;
}
