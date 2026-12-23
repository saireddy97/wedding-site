import type { PreludeEvent } from "../lib/prelude-types";
import { eventAppleCalendarUrl, eventCalendarUrl } from "../lib/wedding-links";
import { ceremonyStart } from "../lib/wedding-time";
import { Countdown } from "./HomeExtras";
import styles from "./save-split.module.css";

export function SaveTheDateSplit({ marriage }: { marriage?: PreludeEvent }) {
  if (!marriage?.date) return null;
  const date = new Date(`${marriage.date}T00:00:00Z`);
  if (!Number.isFinite(date.getTime())) return null;

  const month = date.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
  const weekday = date.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  const start = ceremonyStart(marriage.date, marriage.time);
  const googleUrl = eventCalendarUrl(marriage);
  const appleUrl = eventAppleCalendarUrl(marriage);
  const time = start?.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });

  return (
    <section aria-labelledby="save-the-date" className={styles.split}>
      <div className={styles.details}>
        <h2 id="save-the-date" className={styles.kicker}>Save the Date</h2>
        <p className={styles.month}>{month}</p>
        <div className={styles.dayRow}>
          <span className={styles.side}>{weekday}</span>
          <span className={styles.day}>{day}</span>
          <span className={styles.side}>{year}</span>
        </div>
        {start && time ? <time className={styles.timeBar} dateTime={start.toISOString()}>{time} IST</time> : null}
        {marriage.venue ? <p className={styles.venue}>{marriage.venue}</p> : null}
      </div>

      <div className={styles.actions}>
        {start ? (
          <div className={styles.countdown}>
            <Countdown target={start.toISOString()} />
          </div>
        ) : null}
        {googleUrl && appleUrl ? (
          <div className={styles.calendarActions} role="group" aria-label="Add to calendar">
            <a className={styles.calendarLink} href={googleUrl} target="_blank" rel="noopener noreferrer">Google Calendar</a>
            <a className={styles.calendarLink} href={appleUrl} download="sai-and-harshitha-wedding.ics">Apple / Outlook</a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
