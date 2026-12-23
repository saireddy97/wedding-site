import { PRELUDE_EVENTS } from "../lib/prelude-events";
import { ceremonyStart } from "../lib/wedding-time";
import { CoupleHero } from "./CoupleHero";
import { Reveal } from "./events/Reveal";
import { MobileWeddingCountdown, OurStory, SaveTheDate } from "./WeddingIntro";
import { WeddingHeader } from "./WeddingHeader";
import { WeddingSchedule } from "./WeddingSchedule";

function Ornament() {
  return (
    <div aria-hidden className="mx-auto mt-6 flex items-center justify-center gap-3">
      <span className="h-px w-14 bg-gold/70" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-14 bg-gold/70" />
    </div>
  );
}

export default function Home() {
  const marriage = PRELUDE_EVENTS.find((e) => e.id === "marriage");
  const publicEvents = PRELUDE_EVENTS.filter((e) => e.audience === "everyone");
  const countdownTarget = ceremonyStart(marriage?.date, marriage?.time)?.toISOString() ?? null;

  return (
    <>
      <WeddingHeader current="home" />
      <main className="min-h-screen bg-cream pb-20 text-center text-maroon">
        <CoupleHero date={marriage?.date} />
        {countdownTarget ? <MobileWeddingCountdown target={countdownTarget} /> : null}
        <OurStory />

        <WeddingSchedule events={publicEvents} />

        <section className="mx-auto mt-16 w-[calc(100%-2.5rem)] max-w-md rounded-t-[160px] rounded-b-[2rem] border border-gold/50 bg-cream px-8 pb-12 pt-20">
          <Reveal>
            <h2 className="font-display text-5xl italic text-maroon">Thank You</h2>
            <Ornament />
            <p className="mt-6 text-sm leading-relaxed text-maroon/80">
              Your presence and blessings will make our day complete. Thank you for being part of our story.
            </p>
            <p className="mt-8 font-display text-xl italic text-maroon">With love, Sai &amp; Harshitha</p>
          </Reveal>
        </section>
        <SaveTheDate marriage={marriage} countdownTarget={countdownTarget} />
      </main>
    </>
  );
}
