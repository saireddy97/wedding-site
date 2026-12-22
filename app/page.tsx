import { PRELUDE_EVENTS } from "../lib/prelude-events";
import { CoupleHero } from "./CoupleHero";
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

function FamilyCard({ title }: { title: string }) {
  return (
    <div className="rounded-t-full rounded-b-2xl border border-gold/60 bg-cream px-4 pb-8 pt-12">
      <p className="text-[11px] uppercase tracking-[0.25em] text-maroon/70">{title}</p>
      <p className="mt-4 font-display text-lg italic text-maroon/60">Names to be added</p>
    </div>
  );
}

export default function Home() {
  const marriage = PRELUDE_EVENTS.find((e) => e.id === "marriage");
  const publicEvents = PRELUDE_EVENTS.filter((e) => e.audience === "everyone");

  return (
    <>
      <WeddingHeader current="home" />
      <main className="min-h-screen bg-cream pb-20 text-center text-maroon">
        <CoupleHero date={marriage?.date} time={marriage?.time} />

        <WeddingSchedule events={publicEvents} />

        <section className="mx-auto mt-16 w-[calc(100%-2.5rem)] max-w-md">
          <h2 className="font-display text-4xl text-maroon">Our Families</h2>
          <Ornament />
          <div className="mt-8 grid grid-cols-2 gap-4">
            <FamilyCard title="Groom's family" />
            <FamilyCard title="Bride's family" />
          </div>
          <div className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-gold/60 bg-cream px-6 py-2">
            <span aria-hidden className="h-px w-6 bg-gold/70" />
            <p className="font-display text-lg italic text-maroon">Sharing our happiness</p>
            <span aria-hidden className="h-px w-6 bg-gold/70" />
          </div>
        </section>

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
