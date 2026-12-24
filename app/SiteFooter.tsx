import Image from "next/image";
import Link from "next/link";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Image
          src="/wedding-monogram.png"
          alt="Sai and Harshitha"
          width={56}
          height={56}
          unoptimized
          className={styles.logo}
        />
        <nav aria-label="Footer navigation" className={styles.links}>
          <Link href="/our-story">Our Story</Link>
          <Link href="/events">Events</Link>
          <Link href="/prelude">Prelude</Link>
        </nav>
      </div>
    </footer>
  );
}
