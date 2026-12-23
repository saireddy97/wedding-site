import type { PreludeEvent } from "../lib/prelude-types";
import { eventAppleCalendarUrl, eventCalendarUrl } from "../lib/wedding-links";
import { ceremonyStart } from "../lib/wedding-time";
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
    <table className={`${styles.calendar} font-display`}>
      <caption>{caption}</caption>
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
                      <span className={styles.dateHeart} aria-hidden="true">♡</span>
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
  );
}

export function SaveTheDate({ marriage }: { marriage?: PreludeEvent }) {
  const date = marriage?.date ? new Date(`${marriage.date}T00:00:00Z`) : null;
  const weddingDate = date && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === marriage?.date ? date : null;
  const start = weddingDate ? ceremonyStart(marriage?.date, marriage?.time) : null;
  const calendarUrl = marriage && weddingDate ? eventCalendarUrl(marriage) : null;
  const appleCalendarUrl = marriage && weddingDate ? eventAppleCalendarUrl(marriage) : null;

  return (
    <section className={styles.save} aria-labelledby="save-the-date">
      <div className={styles.saveCard}>
        <h2 id="save-the-date" className={`${styles.saveTitle} font-script`}>Save the <span>Date</span></h2>
        {weddingDate ? <WeddingMonth date={weddingDate} /> : <p>Wedding date to be announced</p>}
        {start ? (
          <time className={styles.date} dateTime={start.toISOString()}>
            {start.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" })} IST
          </time>
        ) : null}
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
