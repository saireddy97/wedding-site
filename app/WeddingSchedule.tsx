import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { PreludeEvent } from "../lib/prelude-types";
import { eventCalendarUrl, eventDirectionsUrl } from "../lib/wedding-links";
import { formatDate, INVITE_IMAGES } from "./events/event-parts";
import { Reveal } from "./events/Reveal";
import { ScheduleInvitation } from "./ScheduleInvitation";
import { ScheduleGallery } from "./ScheduleGallery";
import styles from "./wedding-schedule.module.css";

const ceremonyArt: Record<string, string> = {
  haldi: "/prelude/haldi-cutout.webp",
  sangeet: "/prelude/sangeet-cutout.webp",
  pellikoduku: "/prelude/pellikoduku-cutout.webp",
  pellikuturu: "/prelude/pellikuturu-cutout.webp",
  marriage: "/prelude/marriage-cutout.webp",
};

function ceremonyTitle(event: PreludeEvent) {
  return event.id === "marriage" && event.title === "Marriage" ? "Wedding" : event.title;
}

export function WeddingSchedule({ events }: { events: readonly PreludeEvent[] }) {
  return (
    <section className={styles.schedule} aria-labelledby="wedding-schedule">
      <Reveal>
        <header className={styles.heading}>
          <div className={styles.ornament} aria-hidden="true"><span /></div>
          <h2 id="wedding-schedule" className="font-display">Events</h2>
        </header>
      </Reveal>

      {events.length ? (
        <Reveal delay={0.1}>
          <ScheduleGallery titles={events.map(ceremonyTitle)}>
            {events.map((event) => {
              const art = ceremonyArt[event.id];
              const invite = INVITE_IMAGES[event.id];
              const illustration = (
                <span className={styles.medallion} aria-hidden="true">
                  <span className={`font-script ${styles.ceremonyName}`}>
                    {ceremonyTitle(event)}
                  </span>
                  <Image
                    src={art ?? "/wedding-monogram.png"}
                    alt=""
                    draggable={false}
                    width={560}
                    height={art ? 626 : 560}
                    sizes="(max-width: 639px) min(calc(100vw - 4.25rem), 24rem), 288px"
                    className={art ? styles.illustration : styles.monogram}
                  />
                </span>
              );

              return (
                <Fragment key={event.id}>
                  {invite ? (
                    <ScheduleInvitation
                      title={event.title}
                      invite={invite}
                      summary={[formatDate(event.date), event.time, event.venue].filter(Boolean).join(" · ")}
                      calendarUrl={eventCalendarUrl(event)}
                      directionsUrl={eventDirectionsUrl(event)}
                    >
                      {illustration}
                      <span className={styles.tileAction} aria-hidden="true">View invitation <span>↗</span></span>
                    </ScheduleInvitation>
                  ) : (
                    <Link href={`/events/${event.id}`} className={styles.tile} aria-label={`Open ${event.title} details`}>
                      {illustration}
                      <span className={styles.tileAction} aria-hidden="true">View details <span>↗</span></span>
                    </Link>
                  )}
                </Fragment>
              );
            })}
          </ScheduleGallery>
        </Reveal>
      ) : <p className={styles.empty}>Schedule to be announced.</p>}
    </section>
  );
}
