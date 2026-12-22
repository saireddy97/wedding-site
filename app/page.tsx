import { PRELUDE_EVENTS } from "../lib/prelude-events";
import { formatDate } from "./events/event-parts";
import { CoupleHero } from "./CoupleHero";
import { WeddingHeader } from "./WeddingHeader";

const TIME_ZONE = "+05:30";
const DEFAULT_DURATION_HOURS = 3;

// Start time as an ISO string with the IST offset, e.g. "2027-02-21T10:30:00+05:30".
// Returns null when the date or time isn't in a form we can read (for example "10:30 AM" is fine, "morning" is not).
function startIso(date: string | null, time: string): string | null {
  if (!date) return null;
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hour = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hour += 12;
  return `${date}T${String(hour).padStart(2, "0")}:${match[2]}:00${TIME_ZONE}`;
}

// Start and end as UTC basic format, for calendar links.
function calendarDates(date: string | null, time: string): string | null {
  const iso = startIso(date, time);
  if (!iso) return null;
  const start = new Date(iso);
  const end = new Date(start.getTime() + DEFAULT_DURATION_HOURS * 3_600_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return `${fmt(start)}/${fmt(end)}`;
}

function googleCalendarUrl(title: string, date: string | null, time: string, venue: string): string | null {
  const dates = calendarDates(date, time);
  if (!dates) return null;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${title} | Sai & Harshitha`,
    dates,
    location: venue,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function directionsUrl(venue: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
}

function Ornament() {
  return (
    <div aria-hidden className="mx-auto mt-6 flex items-center justify-center gap-3">
      <span className="h-px w-14 bg-gold/70" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-14 bg-gold/70" />
    </div>
  );
}

function FamilyCard({ title }: { title: string }) {
  return (
    <div className="rounded-t-full rounded-b-2xl border border-gold/60 bg-cream px-4 pb-8 pt-12">
      <p className="text-[11px] uppercase tracking-[0.25em] text-maroon/70">{title}</p>
      <p className="mt-4 font-display text-lg italic text-maroon/60">Names to be added</p>
    </div>
  );
}

export default function Home() {
  const marriage = PRELUDE_EVENTS.find((e) => e.id === "marriage");
  const publicEvents = PRELUDE_EVENTS.filter((e) => e.audience === "everyone");

  return (
    <>
      <WeddingHeader current="home" />
      <main className="min-h-screen bg-cream pb-20 text-center text-maroon">
        <CoupleHero date={marriage?.date} time={marriage?.time} />

        <section className="mx-auto mt-16 w-[calc(100%-2.5rem)] max-w-md">
          <h2 className="font-display text-4xl text-maroon">Schedule</h2>
          <Ornament />
          <ol className="mt-8 space-y-4">
            {publicEvents.map((event) => {
              const calendarLink = googleCalendarUrl(event.title, event.date ?? "", event.time, event.venue);
              return (
                <li key={event.id} className="rounded-2xl border border-gold/50 bg-cream px-6 py-6">
                  <p className="font-display text-3xl text-maroon">{event.title}</p>
                  <p className="mt-2 text-sm text-maroon/90">{formatDate(event.date)}</p>
                  {event.time ? <p className="text-sm text-maroon/90">{event.time}</p> : null}
                  {event.venue ? <p className="mt-2 text-sm text-maroon/80">{event.venue}</p> : null}
                  {event.venue || calendarLink ? (
                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                      {event.venue ? (
                        <a
                          href={directionsUrl(event.venue)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium uppercase tracking-wider text-maroon underline underline-offset-4"
                        >
                          Directions
                        </a>
                      ) : null}
                      {calendarLink ? (
                        <a
                          href={calendarLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium uppercase tracking-wider text-maroon underline underline-offset-4"
                        >
                          Add to calendar
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </section>

        <section className="mx-auto mt-16 w-[calc(100%-2.5rem)] max-w-md">
          <h2 className="font-display text-4xl text-maroon">Our Families</h2>
          <Ornament />
          <div className="mt-8 grid grid-cols-2 gap-4">
            <FamilyCard title="Groom's family" />
            <FamilyCard title="Bride's family" />
          </div>
          <div className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-gold/60 bg-cream px-6 py-2">
            <span aria-hidden className="h-px w-6 bg-gold/70" />
            <p className="font-display text-lg italic text-maroon">Sharing our happiness</p>
            <span aria-hidden className="h-px w-6 bg-gold/70" />
          </div>
        </section>

        <section className="mx-auto mt-16 w-[calc(100%-2.5rem)] max-w-md rounded-t-[160px] rounded-b-[2rem] border border-gold/50 bg-cream px-8 pb-12 pt-20">
          <h2 className="font-display text-5xl italic text-maroon">Thank You</h2>
          <Ornament />
          <p className="mt-6 text-sm leading-relaxed text-maroon/80">
            Your presence and blessings will make our day complete. Thank you for being part of our story.
          </p>
          <p className="mt-8 font-display text-xl italic text-maroon">With love, Sai &amp; Harshitha</p>
        </section>
      </main>
    </>
  );
}
