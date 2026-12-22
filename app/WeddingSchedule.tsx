import Image from "next/image";
import Link from "next/link";
import type { PreludeEvent } from "../lib/prelude-types";
import { formatDate, INVITE_IMAGES } from "./events/event-parts";
import { ScheduleInvitation } from "./ScheduleInvitation";
import styles from "./wedding-schedule.module.css";

const referenceArt: Record<string, { src: string; width: number; height: number }> = {
  haldi: { src: "/prelude/haldi-timeline.webp", width: 320, height: 334 },
  sangeet: { src: "/prelude/sangeet-timeline.webp", width: 319, height: 344 },
  marriage: { src: "/prelude/marriage-timeline.webp", width: 319, height: 357 },
};

const ceremonyArt: Record<string, string> = {
  pellikoduku: "/prelude/pellikoduku-timeline.webp",
  pellikuturu: "/prelude/pellikuturu-timeline.webp",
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
            const reference = referenceArt[event.id];
            const art = ceremonyArt[event.id];
            const invite = INVITE_IMAGES[event.id];
            const illustration = reference ? (
              <Image {...reference} alt="" sizes="(max-width: 639px) 46vw, 304px" className={styles.referenceArt} />
            ) : (
              <span className={styles.medallion} aria-hidden="true">
                <span className={`font-script ${styles.ceremonyName}`}>{event.title}</span>
                <Image
                  src={art ?? "/wedding-monogram.png"}
                  alt=""
                  width={560}
                  height={560}
                  sizes="(max-width: 639px) 42vw, 280px"
                  className={art ? styles.ceremonyArt : styles.monogram}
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
