import { PRELUDE_EVENTS } from "../lib/prelude-events";
import { ceremonyStart } from "../lib/wedding-time";
import { CoupleHero } from "./CoupleHero";
import { Countdown } from "./HomeExtras";
import { OurStory } from "./WeddingIntro";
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
  const ceremony = ceremonyStart(marriage?.date, marriage?.time);

  return (
    <>
      <WeddingHeader current="home" />
      <main className="min-h-screen bg-cream pb-20 text-center text-maroon">
        <CoupleHero date={marriage?.date} />
        {ceremony ? (
          <div className="mx-auto my-16 max-w-2xl px-6">
            <div className="flex items-center justify-center gap-4">
              <span aria-hidden className="h-px w-16 bg-gold/70 sm:w-24" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em]">Just</p>
              <span aria-hidden className="h-px w-16 bg-gold/70 sm:w-24" />
            </div>
            <div className="my-10 rounded-2xl border border-gold/60 px-6 py-8 shadow-md">
              <Countdown target={ceremony.toISOString()} />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em]">Until we get married!</p>
          </div>
        ) : null}
        <OurStory />

        <WeddingSchedule events={publicEvents} />

        <section className="mx-auto mt-16 w-[calc(100%-2.5rem)] max-w-md rounded-t-[160px] rounded-b-[2rem] border border-gold/50 bg-cream px-8 pb-12 pt-20">
          <h2 className="font-display text-5xl italic text-maroon">Thank You</h2>
          <Ornament />
          <p className="mt-6 text-sm leading-relaxed text-maroon/80">
            Your presence and blessings will make our day complete. Thank you for being part of our story.
          </p>
          <p className="mt-8 font-display text-xl italic text-maroon">With love, Sai &amp; Harshitha</p>
        </section>
      </main>
    </>
  );
}
