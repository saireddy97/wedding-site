import Image from "next/image";
import Link from "next/link";
import { formatDate } from "./events/event-parts";
import styles from "./couple-hero.module.css";

export function CoupleHero({ date }: { date?: string | null }) {
  return (
    <section className={styles.hero} aria-labelledby="couple-names">
      <Image
        src="/couple-photo.webp"
        alt="Sai and Harshitha at their engagement"
        fill
        priority
        sizes="(max-aspect-ratio: 3/2) 140svh, 100vw"
        className={styles.photo}
      />
      <div>
        <h1 id="couple-names" className={`${styles.names} font-display`}>Sai <i>&amp;</i> Harshitha</h1>
        {date ? <p className={`${styles.date} mt-5`}>{formatDate(date)}</p> : null}
        <Link href="/events" className={styles.link}>Explore the celebrations <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
