import Image from "next/image";
import { Countdown } from "./HomeExtras";
import styles from "./big-day.module.css";

export function BigDay({ target }: { target: string | null }) {
  return (
    <section aria-labelledby="big-day" className={styles.section}>
      <figure className={styles.polaroid}>
        <div className={styles.frame}>
          <Image src="/big-day-hands.webp" alt="Sai and Harshitha's hands with henna and rings" fill sizes="(max-width: 767px) 60vw, 14rem" className={styles.photo} />
        </div>
      </figure>

      <div className={styles.center}>
        <h2 id="big-day" className={styles.label}>The Big Day</h2>
        {target ? <Countdown target={target} /> : null}
      </div>

      <p className={styles.script}>Counting down to forever</p>
    </section>
  );
}
