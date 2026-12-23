import { Countdown } from "./HomeExtras";
import styles from "./countdown-banner.module.css";

export function CountdownBanner({ target }: { target: string | null }) {
  if (!target) return null;

  return (
    <section aria-labelledby="countdown-heading" className={styles.banner}>
      <h2 id="countdown-heading" className={styles.label}>Just</h2>
      <Countdown target={target} />
      <p className={styles.caption}>Until we get married!</p>
    </section>
  );
}
