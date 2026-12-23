import Image from "next/image";
import { Countdown } from "./HomeExtras";
import styles from "./big-day.module.css";

export function BigDay({ target }: { target: string | null }) {
  return (
    <section aria-labelledby="big-day" className={styles.section}>
      <svg aria-hidden viewBox="0 0 90 220" className={styles.sprig}>
        <g fill="none" stroke="var(--maroon)" strokeWidth="1" strokeLinecap="round">
          <path d="M45 218 C40 170 48 120 36 40" />
          <path d="M42 150 C28 140 22 128 24 116" />
          <path d="M44 120 C58 108 66 96 64 82" />
          <path d="M40 90 C26 80 20 68 22 56" />
          <path d="M42 60 C52 50 56 38 54 26" />
          <circle cx="24" cy="112" r="3" />
          <circle cx="64" cy="78" r="3" />
          <circle cx="22" cy="52" r="3" />
          <circle cx="54" cy="22" r="3" />
          <circle cx="36" cy="36" r="2.5" />
        </g>
      </svg>

      <div className={styles.center}>
        <h2 id="big-day" className={styles.label}>The Big Day</h2>
        {target ? <Countdown target={target} /> : null}
      </div>

      <figure className={styles.polaroid}>
        <div className={styles.frame}>
          <Image src="/wedding-portrait.webp" alt="" fill sizes="(max-width: 767px) 60vw, 16rem" className={styles.photo} />
        </div>
      </figure>

      <p className={styles.script}>Counting down to forever</p>
    </section>
  );
}
