import Image from "next/image";
import styles from "./wedding-intro.module.css";

export function SaveTheDate() {
  return (
    <section className={styles.save} aria-label="Save the date">
      <Image
        src="/save-the-date.png"
        alt="Save the date: Sunday 21 February 2027 at 10:30 AM"
        width={1080}
        height={632}
        sizes="(max-width: 767px) 100vw, 48rem"
        className={styles.saveImage}
      />
    </section>
  );
}

export function OurStory() {
  return (
    <section className={styles.story} aria-labelledby="our-story">
      <div className={styles.storyOrnament} aria-hidden="true"><span /></div>
      <h2 id="our-story" className="font-display">Our Story</h2>
      <p className="font-display">
        Our engagement marked the beginning of a new chapter together. Now we’re looking forward to our wedding day and to celebrating it with the people who mean the most to us.
      </p>
    </section>
  );
}
