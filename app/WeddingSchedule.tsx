import Image from "next/image";
import Link from "next/link";
import type { PreludeEvent } from "../lib/prelude-types";
import { eventCalendarUrl, eventDirectionsUrl } from "../lib/wedding-links";
import { ceremonyStart } from "../lib/wedding-time";
import { formatDate, INVITE_IMAGES } from "./events/event-parts";
import styles from "./wedding-schedule.module.css";

const scheduleArt: Record<string, string> = {
  haldi: "/prelude/haldi-schedule.webp",
  sangeet: "/prelude/sangeet-schedule.webp",
  pellikoduku: "/prelude/pellikoduku-schedule.webp",
  pellikuturu: "/prelude/pellikuturu-schedule.webp",
  marriage: "/prelude/marriage-schedule.webp",
};

export function WeddingSchedule({ events, welcome }: {
  events: readonly PreludeEvent[];
  welcome?: string;
}) {
  return (
    <section className={styles.schedule} aria-labelledby="wedding-schedule">
      <header className={styles.heading}>
        <div className={styles.ornament} aria-hidden="true"><span /></div>
        <h2 id="wedding-schedule" className="font-display">Wedding schedule</h2>
        {welcome ? <p>{welcome}</p> : null}
      </header>

      {events.length ? (
        <ol role="list" className={styles.timeline}>
          {events.map((event) => {
            const art = scheduleArt[event.id] ?? INVITE_IMAGES[event.id]?.src;
            const directions = eventDirectionsUrl(event);
            const calendar = eventCalendarUrl(event);
            const start = ceremonyStart(event.date, event.time);

            return (
              <li key={event.id} className={styles.row}>
                <div className={styles.medallion} aria-hidden="true">
                  {art ? (
                    <Image src={art} alt="" fill sizes="(max-width: 639px) 144px, 256px" />
                  ) : (
                    <Image src="/wedding-monogram.png" alt="" width={80} height={80} className={styles.monogram} />
                  )}
                </div>
                <span className={styles.marker} aria-hidden="true" />
                <div className={styles.details}>
                  <h3 className="font-display">{event.title}</h3>
                  <time className={styles.date} dateTime={start?.toISOString() ?? event.date ?? undefined}>
                    {formatDate(event.date)}
                    {event.time ? <span>{event.time}</span> : null}
                  </time>
                  {event.venue ? <p className={styles.venue}>{event.venue}</p> : null}
                  <div className={styles.actions}>
                    <Link href={`/events/${event.id}`}>Details <span aria-hidden="true">→</span></Link>
                    {directions ? <a href={directions} target="_blank" rel="noopener noreferrer">Directions <span aria-hidden="true">↗</span></a> : null}
                    {calendar ? <a href={calendar} target="_blank" rel="noopener noreferrer">Add to calendar <span aria-hidden="true">↗</span></a> : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      ) : <p className={styles.empty}>Schedule to be announced.</p>}

      <div className={styles.footer}>
        <Link href="/events">View all events <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
