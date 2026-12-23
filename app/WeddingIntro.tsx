import type { PreludeEvent } from "../lib/prelude-types";
import { eventAppleCalendarUrl, eventCalendarUrl } from "../lib/wedding-links";
import { ceremonyStart } from "../lib/wedding-time";
import styles from "./wedding-intro.module.css";

export function SaveTheDate({ marriage }: { marriage?: PreludeEvent }) {
  const date = marriage?.date ? new Date(`${marriage.date}T00:00:00Z`) : null;
  const weddingDate = date && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === marriage?.date ? date : null;
  const start = weddingDate ? ceremonyStart(marriage?.date, marriage?.time) : null;
  const calendarUrl = marriage && weddingDate ? eventCalendarUrl(marriage) : null;
  const appleCalendarUrl = marriage && weddingDate ? eventAppleCalendarUrl(marriage) : null;
  const weekday = weddingDate?.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
  const month = weddingDate?.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
  const day = weddingDate?.getUTCDate();
  const time = start?.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });

  return (
    <section className={styles.save} aria-labelledby="save-the-date">
      <div className={styles.saveBody}>
        <div className={styles.saveOrnament} aria-hidden="true"><span /></div>
        <h2 id="save-the-date" className="font-script">Save the Date</h2>
        {weekday && month && day ? (
          <div className={styles.dateRow}>
            <span className={styles.weekday}>{weekday}</span>
            <span className={styles.rule} aria-hidden="true" />
            <span className={styles.monthDay}>
              <span className={styles.month}>{month}</span>
              <span className={styles.dayNum}>{day}</span>
            </span>
            {time ? (
              <>
                <span className={styles.rule} aria-hidden="true" />
                <time className={styles.timeText} dateTime={start?.toISOString()}>At {time}</time>
              </>
            ) : null}
          </div>
        ) : <p>Wedding date to be announced</p>}
      </div>
      {calendarUrl && appleCalendarUrl ? (
        <div className={styles.calendarActions} role="group" aria-label="Add to calendar">
          <a className={styles.calendarLink} href={calendarUrl} target="_blank" rel="noopener noreferrer">Google Calendar</a>
          <a className={styles.calendarLink} href={appleCalendarUrl} download="sai-and-harshitha-wedding.ics">Apple Calendar</a>
        </div>
      ) : null}
    </section>
  );
}

export function OurStory() {
  return (
    <section className={styles.story} aria-labelledby="our-story">
      <div className={styles.storyOrnament} aria-hidden="true"><span /></div>
      <h2 id="our-story" className="font-display">Our Story</h2>
      <p className="font-display">
        Our engagement marked the beginning of a new chapter together. Now we’re looking forward to our wedding day and to celebrating it with the people who mean the most to us.
      </p>
    </section>
  );
}
