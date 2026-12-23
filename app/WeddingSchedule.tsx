import Image from "next/image";
import Link from "next/link";
import type { PreludeEvent } from "../lib/prelude-types";
import { formatDate, INVITE_IMAGES } from "./events/event-parts";
import { ScheduleInvitation } from "./ScheduleInvitation";
import styles from "./wedding-schedule.module.css";

const ceremonyArt: Record<string, string> = {
  haldi: "/prelude/haldi-cutout.webp",
  sangeet: "/prelude/sangeet-cutout.webp",
  pellikoduku: "/prelude/pellikoduku-cutout.webp",
  pellikuturu: "/prelude/pellikuturu-cutout.webp",
  marriage: "/prelude/marriage-cutout.webp",
};

export function WeddingSchedule({ events }: { events: readonly PreludeEvent[] }) {
  return (
    <section className={styles.schedule} aria-labelledby="wedding-schedule">
      <header className={styles.heading}>
        <div className={styles.ornament} aria-hidden="true"><span /></div>
        <h2 id="wedding-schedule" className="font-display">Wedding schedule</h2>
      </header>

      {events.length ? (
        <ol role="list" className={styles.timeline}>
          {events.map((event) => {
            const art = ceremonyArt[event.id];
            const invite = INVITE_IMAGES[event.id];
            const illustration = (
              <span className={styles.medallion} aria-hidden="true">
                <span className={`font-script ${styles.ceremonyName}`}>
                  {event.id === "marriage" && event.title === "Marriage" ? "Wedding" : event.title}
                </span>
                <Image
                  src={art ?? "/wedding-monogram.png"}
                  alt=""
                  width={560}
                  height={art ? 626 : 560}
                  sizes="(max-width: 639px) 43vw, 304px"
                  className={art ? styles.illustration : styles.monogram}
                />
              </span>
            );

            return (
              <li key={event.id} className={styles.row}>
                <span className={styles.marker} aria-hidden="true" />
                {invite ? (
                  <ScheduleInvitation
                    title={event.title}
                    invite={invite}
                    summary={[formatDate(event.date), event.time, event.venue].filter(Boolean).join(" · ")}
                  >
                    {illustration}
                  </ScheduleInvitation>
                ) : (
                  <Link href={`/events/${event.id}`} className={styles.tile} aria-label={`Open ${event.title} details`}>
                    {illustration}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      ) : <p className={styles.empty}>Schedule to be announced.</p>}
    </section>
  );
}
