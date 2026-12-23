import type { PreludeEvent } from "../lib/prelude-types";
import { eventCalendarUrl } from "../lib/wedding-links";
import { ceremonyStart } from "../lib/wedding-time";
import { Countdown } from "./HomeExtras";
import styles from "./wedding-intro.module.css";

const weekdays = [
  ["Mon", "Monday"], ["Tue", "Tuesday"], ["Wed", "Wednesday"],
  ["Thu", "Thursday"], ["Fri", "Friday"], ["Sat", "Saturday"], ["Sun", "Sunday"],
];

function WeddingMonth({ date }: { date: Date }) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const day = date.getUTCDate();
  const offset = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const weekCount = Math.ceil((offset + lastDay) / 7);
  const caption = date.toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div className={styles.calendarCard}>
      <table className={styles.calendar}>
        <caption className="font-display">{caption}</caption>
        <thead>
          <tr>{weekdays.map(([short, full]) => <th key={short} scope="col" abbr={full}>{short}</th>)}</tr>
        </thead>
        <tbody>
          {Array.from({ length: weekCount }, (_, week) => (
            <tr key={week}>
              {weekdays.map(([short], index) => {
                const number = week * 7 + index - offset + 1;
                return (
                  <td key={short}>
                    {number === day ? (
                      <strong className={styles.weddingDay}>
                        {number}<span className="sr-only">, Wedding day</span>
                      </strong>
                    ) : number > 0 && number <= lastDay ? number : null}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.calendarKey}><span aria-hidden="true" /> Wedding day</p>
    </div>
  );
}

export function SaveTheDate({ marriage }: { marriage?: PreludeEvent }) {
  const date = marriage?.date ? new Date(`${marriage.date}T00:00:00Z`) : null;
  const weddingDate = date && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === marriage?.date ? date : null;
  const start = weddingDate ? ceremonyStart(marriage?.date, marriage?.time) : null;
  const calendarUrl = marriage && weddingDate ? eventCalendarUrl(marriage) : null;

  return (
    <section className={styles.save} aria-labelledby="save-the-date">
      <div className={styles.saveLayout}>
        <div className={styles.saveCopy}>
          <h2 id="save-the-date" className="font-display">Save the Date</h2>
          {weddingDate ? (
            <time className={`${styles.date} font-display`} dateTime={start?.toISOString() ?? marriage?.date ?? undefined}>
              {weddingDate.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
              {start ? (
                <span>{start.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" })} IST</span>
              ) : null}
            </time>
          ) : <p className={styles.date}>Wedding date to be announced</p>}
          {calendarUrl ? (
            <a className={styles.calendarLink} href={calendarUrl} target="_blank" rel="noopener noreferrer">Add to calendar <span aria-hidden="true">↗</span></a>
          ) : null}
          {start ? <div className={styles.countdown}><Countdown target={start.toISOString()} /></div> : null}
        </div>
        {weddingDate ? <WeddingMonth date={weddingDate} /> : null}
      </div>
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
