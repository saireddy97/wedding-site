import Image from "next/image";
import styles from "./couple-hero.module.css";

export function CoupleHero({ date }: { date?: string | null }) {
  const weddingDay = date ? new Date(`${date}T00:00:00Z`) : null;
  const formattedDate = weddingDay && Number.isFinite(weddingDay.getTime())
    ? weddingDay.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }).replaceAll("/", " · ")
    : null;

  return (
    <section className={styles.hero} aria-labelledby="couple-names">
      <div className={styles.feature}>
        <div className={styles.copy}>
          <p className={styles.together}>Together Forever</p>
          <h1 id="couple-names" className={`${styles.names} font-display`}>
            Sai <i>&amp;</i> Harshitha
          </h1>
          <p className={`${styles.announcement} font-display`}>We Are Getting Married</p>
          {formattedDate ? <time className={`${styles.weddingDay} font-display`} dateTime={date ?? undefined}>{formattedDate}</time> : null}
        </div>
        <div className={styles.portrait}>
          <Image
            src="/wedding-portrait.webp"
            alt="Sai and Harshitha at their engagement"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 60vw"
            className={styles.photo}
          />
        </div>
      </div>
    </section>
  );
}
