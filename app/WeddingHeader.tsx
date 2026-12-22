import Image from "next/image";
import Link from "next/link";
import styles from "./wedding-header.module.css";

export function WeddingHeader({ current }: { current?: "home" | "events" | "prelude" }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Sai and Harshitha home">
          <Image src="/wedding-monogram.png" alt="" width={44} height={44} unoptimized />
        </Link>
        <nav aria-label="Wedding navigation" className={styles.nav}>
          <Link href="/" aria-current={current === "home" ? "page" : undefined}>Home</Link>
          <Link href="/events" aria-current={current === "events" ? "page" : undefined}>Events</Link>
          <Link href="/prelude" aria-current={current === "prelude" ? "page" : undefined}>Prelude</Link>
        </nav>
      </div>
    </header>
  );
}
