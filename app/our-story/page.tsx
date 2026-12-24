import type { Metadata } from "next";
import { SiteFooter } from "../SiteFooter";
import { WeddingHeader } from "../WeddingHeader";
import { StoryContent } from "../WeddingIntro";
import styles from "../wedding-intro.module.css";
import headingStyles from "../wedding-schedule.module.css";

export const metadata: Metadata = {
  title: "Our Story | Sai & Harshitha",
  description: "How Sai and Harshitha met and fell in love.",
};

export default function OurStoryPage() {
  return (
    <>
      <WeddingHeader />
      <main className="min-h-screen bg-cream text-center text-maroon">
        <section className={styles.story} aria-labelledby="our-story">
          <header className={headingStyles.heading}>
            <h1 id="our-story" className="font-display">Our Story</h1>
          </header>
          <StoryContent showMore={false} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
