import Image from "next/image";
import Link from "next/link";
import { formatDate } from "./events/event-parts";
import styles from "./couple-hero.module.css";

export function CoupleHero({ date }: { date?: string | null }) {
  return (
    <section className={styles.hero} aria-labelledby="couple-names">
      <div className={styles.copy}>
        <h1 id="couple-names" className={`${styles.names} font-display`}>
          Sai <i>&amp;</i>{" "}<span>Harshitha</span>
        </h1>
        {date ? <p className={`${styles.date} mt-5`}>{formatDate(date)}</p> : null}
        <Link href="/events" className={styles.link}>Explore the celebrations <span aria-hidden="true">→</span></Link>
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
