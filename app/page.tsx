import { PRELUDE_EVENTS } from "../lib/prelude-events";
import { ceremonyStart } from "../lib/wedding-time";
import { CoupleHero } from "./CoupleHero";
import { MobileWeddingCountdown, OurStory, SaveTheDate } from "./WeddingIntro";
import { WeddingHeader } from "./WeddingHeader";
import { SiteFooter } from "./SiteFooter";
import { WeddingSchedule } from "./WeddingSchedule";

export default function Home() {
  const marriage = PRELUDE_EVENTS.find((e) => e.id === "marriage");
  const publicEvents = PRELUDE_EVENTS.filter((e) => e.audience === "everyone");
  const countdownTarget = ceremonyStart(marriage?.date, marriage?.time)?.toISOString() ?? null;

  return (
    <>
      <WeddingHeader current="home" />
      <main className="min-h-screen bg-cream text-center text-maroon">
        <CoupleHero date={marriage?.date} />
        {countdownTarget ? <MobileWeddingCountdown target={countdownTarget} /> : null}
        <OurStory />

        <WeddingSchedule events={publicEvents} />

        <SaveTheDate marriage={marriage} countdownTarget={countdownTarget} />
      </main>
      <SiteFooter />
    </>
  );
}
