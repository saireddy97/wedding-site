import Image from "next/image";
import Link from "next/link";
import type { PreludeEvent } from "../lib/prelude-types";
import { eventCalendarUrl, eventDirectionsUrl } from "../lib/wedding-links";
import { ceremonyStart } from "../lib/wedding-time";
import { Countdown } from "./HomeExtras";
import { Reveal } from "./events/Reveal";
import styles from "./wedding-intro.module.css";
import headingStyles from "./wedding-schedule.module.css";

const weekdayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_MS = 86_400_000;
const HEART_PATH = "M12 21s-7.5-4.6-9.4-9.1C1.2 8.6 3.3 5 6.9 5c2 0 3.4 1.1 4.1 2.2C11.7 6.1 13.1 5 15.1 5c3.6 0 5.7 3.6 4.3 6.9C19.5 16.4 12 21 12 21z";

function WeddingCountdown({ target }: { target: string }) {
  return (
    <>
      <Countdown target={target} />
      <p className={styles.untilText}>Until we get married!</p>
    </>
  );
}

export function MobileWeddingCountdown({ target }: { target: string }) {
  return (
    <section className={styles.mobileCountdown} aria-label="Wedding countdown">
      <Reveal>
        <div className={styles.mobileCountdownPanel}>
          <WeddingCountdown target={target} />
        </div>
      </Reveal>
    </section>
  );
}

export function SaveTheDate({ marriage, countdownTarget }: { marriage?: PreludeEvent; countdownTarget?: string | null }) {
  const date = marriage?.date ? new Date(`${marriage.date}T00:00:00Z`) : null;
  const weddingDate = date && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === marriage?.date ? date : null;
  const start = weddingDate ? ceremonyStart(marriage?.date, marriage?.time) : null;
  const time = start?.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
  const calendarUrl = marriage && weddingDate ? eventCalendarUrl(marriage) : null;
  const directionsUrl = marriage ? eventDirectionsUrl(marriage) : null;
  const venue = marriage?.venueLabel || marriage?.venue;

  let monthLabel = "";
  let week: { day: number; isWedding: boolean }[] = [];
  if (weddingDate) {
    const weekIndex = (weddingDate.getUTCDay() + 6) % 7;
    const monday = weddingDate.getTime() - weekIndex * DAY_MS;
    week = Array.from({ length: 7 }, (_, i) => {
      const current = new Date(monday + i * DAY_MS);
      return { day: current.getUTCDate(), isWedding: current.getTime() === weddingDate.getTime() };
    });
    monthLabel = `${weddingDate.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" })} ${weddingDate.getUTCFullYear()}`;
  }

  return (
    <section className={styles.save} aria-labelledby="save-the-date">
      <Reveal>
      <div className={styles.saveContent}>
      <h2 id="save-the-date" className={styles.saveHeading}>
        <Image
          src="/save-the-date-heading.png"
          alt="Save the Date"
          width={854}
          height={133}
          sizes="(max-width: 767px) 100vw, 48rem"
          className={styles.saveImage}
        />
      </h2>

      <div className={styles.splitRow}>
        <div className={styles.splitLeft}>
          {weddingDate ? (
            <div className={styles.calendar}>
              <p className={styles.calMonth}>{monthLabel}</p>
              <div className={styles.calWeekdays}>
                {weekdayLabels.map((label) => <span key={label}>{label}</span>)}
              </div>
              <div className={styles.calDays}>
                {week.map(({ day, isWedding }) => (
                  <span key={day} className={styles.calDay}>
                    {isWedding ? (
                      <svg aria-hidden="true" viewBox="0 0 24 24" className={styles.heart}>
                        <path d={HEART_PATH} fill="currentColor" />
                      </svg>
                    ) : null}
                    <span className={styles.dayNum}>{day}</span>
                  </span>
                ))}
              </div>
              {time ? <p className={styles.calTime}><span aria-hidden="true">🕥</span> {time}</p> : null}
            </div>
          ) : <p>Wedding date to be announced</p>}
        </div>

        {countdownTarget ? (
          <div className={styles.splitRight}>
            <WeddingCountdown target={countdownTarget} />
          </div>
        ) : null}
      </div>
      {venue ? (
        <p className={styles.venue}>
          <svg aria-hidden="true" viewBox="0 0 24 29" className={styles.venuePin}>
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M12 1C6.5 1 2 5.4 2 11c0 6.3 5.7 12.2 9.2 16.5a1 1 0 0 0 1.6 0C16.3 23.2 22 17.3 22 11 22 5.4 17.5 1 12 1Zm0 5a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Z"
            />
            <path d="M5 10a7.4 7.4 0 0 1 7-6.5" fill="none" stroke="#fff9f0" strokeOpacity=".35" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
          <span>{venue}</span>
        </p>
      ) : null}
      </div>
      {calendarUrl || directionsUrl ? (
        <div className={styles.calendarActions} role="group" aria-label="Wedding links">
          {calendarUrl ? (
            <a className={styles.calendarLink} href={calendarUrl} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24" className={styles.calendarIcon}>
                <rect x="3" y="4" width="18" height="17" rx="2" />
                <path d="M3 10h18M8 2v4M16 2v4" />
              </svg>
              Google Calendar
            </a>
          ) : null}
          {directionsUrl ? (
            <a className={styles.calendarLink} href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24" className={styles.calendarIcon}>
                <path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Get directions
            </a>
          ) : null}
        </div>
      ) : null}
      <p className={styles.saveNote}>
        We look forward to celebrating this special occasion with you and your family.
        <span className={styles.saveSignoff}>With Love.</span>
        <span className={styles.saveSignoff}>Sai &amp; Harshitha</span>
      </p>
      </Reveal>
    </section>
  );
}

export function StoryContent({ showMore = true }: { showMore?: boolean }) {
  return (
    <Reveal>
      <div className={styles.storyLayout}>
        <div className={styles.storyPhoto}>
          <Image
            src="/wedding-engagement.webp"
            alt="Sai and Harshitha at their engagement"
            width={1700}
            height={1133}
            sizes="(max-width: 767px) min(80vw, 320px), 324px"
          />
        </div>
        <div className={styles.storyTitle}>
          <h3 className="font-display">Two People, One Beautiful Journey</h3>
        </div>
        <div className={styles.storyBody}>
          <p className={styles.storyText}>
            From unexpected conversations to a love that just felt right, our story is a reminder that the best things in life aren’t planned — they just happen.
          </p>
          {showMore ? (
            <Link href="/our-story" className={styles.storyMore}>
              <span>Read more</span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

export function OurStory() {
  return (
    <section className={styles.story} aria-labelledby="our-story">
      <Reveal>
        <header className={headingStyles.heading}>
          <h2 id="our-story" className="font-display">Our Story</h2>
        </header>
      </Reveal>
      <StoryContent />
    </section>
  );
}
