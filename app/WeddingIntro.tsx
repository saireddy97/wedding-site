import Image from "next/image";
import styles from "./wedding-intro.module.css";

export function SaveTheDate() {
  return (
    <section className={styles.save} aria-labelledby="save-the-date">
      <div className={styles.saveOrnament} aria-hidden="true"><span /></div>
      <h2 id="save-the-date" className={styles.saveHeading}>
        <Image
          src="/save-the-date-heading.png"
          alt="Save the Date"
          width={1080}
          height={282}
          sizes="(max-width: 767px) 100vw, 48rem"
          className={styles.saveImage}
        />
      </h2>
      <Image
        src="/save-the-date-details.png"
        alt="Sunday 21 February 2027 at 10:30 AM"
        width={1080}
        height={458}
        sizes="(max-width: 767px) 100vw, 40rem"
        className={styles.saveDetails}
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
