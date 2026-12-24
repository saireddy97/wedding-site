import Link from "next/link";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={`${styles.names} font-display`}>Sai <i>&amp;</i> Harshitha</p>
        <nav aria-label="Footer navigation" className={styles.links}>
          <Link href="/our-story">Our Story</Link>
          <Link href="/events">Events</Link>
          <Link href="/prelude">Prelude</Link>
        </nav>
      </div>
    </footer>
  );
}
