import Image from "next/image";
import { ceremonyStart } from "../lib/wedding-time";
import { formatDate } from "./events/event-parts";
import { Countdown } from "./HomeExtras";
import styles from "./couple-hero.module.css";

export function CoupleHero({ date, time }: { date?: string | null; time?: string }) {
  const start = ceremonyStart(date, time);
  const clockTime = start?.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <section className={styles.hero} aria-labelledby="couple-names">
      <div className={styles.copy}>
        <h1 id="couple-names" className={`${styles.names} font-display`}>
          Sai <i>&amp;</i>{" "}<span>Harshitha</span>
        </h1>
        {date ? (
          <time className={styles.date} dateTime={start?.toISOString() ?? date}>
            {formatDate(date)}
            {clockTime ? ` · ${clockTime} IST` : null}
          </time>
        ) : null}
        {start ? (
          <div className={styles.countdown}>
            <Countdown target={start.toISOString()} />
          </div>
        ) : null}
      </div>
      <div className={styles.portrait}>
        <Image
          src="/engagement-portrait.webp"
          alt="Sai and Harshitha at their engagement"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 56vw"
          className={styles.photo}
        />
      </div>
    </section>
  );
}
