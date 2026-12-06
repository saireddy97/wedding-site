import Link from "next/link";
import { HomeIntro } from "./HomeIntro";
import { PRELUDE_EVENTS } from "../lib/prelude-events";
import { formatDate } from "./events/event-parts";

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
    <div className="rounded-t-full rounded-b-2xl border border-gold/60 bg-[#fbe7e4] px-4 pb-8 pt-12">
      <p className="text-[11px] uppercase tracking-[0.25em] text-maroon/70">{title}</p>
      <p className="mt-4 font-display text-lg italic text-maroon/60">Names to be added</p>
    </div>
  );
}

export default function Home() {
  const marriage = PRELUDE_EVENTS.find((e) => e.id === "marriage");

  return (
    <HomeIntro>
      <main className="min-h-screen bg-blush px-5 pb-20 pt-12 text-center text-maroon">
        <section
          className="-mx-5 -mt-12 bg-cover bg-center px-5 pb-12 pt-16"
          style={{ backgroundImage: "url(/prelude/intro/doorway.webp)" }}
        >
          <div className="mx-auto max-w-md rounded-[2rem] border border-gold/50 bg-[#fbf3e8]/90 px-6 py-10 shadow-sm backdrop-blur-[2px]">
            <p className="text-[11px] uppercase tracking-[0.3em] text-maroon/70">
              You are cordially invited to the wedding celebration of
            </p>
            <h1 className="mt-6 font-display text-5xl leading-tight text-maroon sm:text-6xl">
              Sai <span className="italic text-gold">&amp;</span> Harshitha
            </h1>
            <Ornament />
            {marriage ? (
              <div className="mt-6 space-y-1 text-sm text-maroon/90">
                <p>{formatDate(marriage.date)}</p>
                {marriage.time ? <p>{marriage.time}</p> : null}
                {marriage.venue ? <p className="pt-1 text-maroon/80">{marriage.venue}</p> : null}
              </div>
            ) : null}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/events"
                className="rounded-full bg-maroon px-6 py-2.5 text-sm font-medium text-cream transition hover:bg-maroon/90"
              >
                View events
              </Link>
              <Link
                href="/prelude"
                className="rounded-full border border-maroon/40 px-6 py-2.5 text-sm font-medium text-maroon transition hover:bg-maroon/5"
              >
                Games
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-md">
          <h2 className="font-display text-4xl text-maroon">Our Families</h2>
          <Ornament />
          <div className="mt-8 grid grid-cols-2 gap-4">
            <FamilyCard title="Groom's family" />
            <FamilyCard title="Bride's family" />
          </div>
          <div className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-gold/60 bg-[#fbe7e4] px-6 py-2">
            <span aria-hidden className="h-px w-6 bg-gold/70" />
            <p className="font-display text-lg italic text-maroon">Sharing our happiness</p>
            <span aria-hidden className="h-px w-6 bg-gold/70" />
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-md rounded-t-[160px] rounded-b-[2rem] border border-gold/50 bg-[#fbe7e4] px-8 pb-12 pt-20">
          <h2 className="font-display text-5xl italic text-maroon">Thank You</h2>
          <Ornament />
          <p className="mt-6 text-sm leading-relaxed text-maroon/80">
            Your presence and blessings will make our day complete. Thank you for being part of our story.
          </p>
          <p className="mt-8 font-display text-xl italic text-maroon">With love, Sai &amp; Harshitha</p>
        </section>
      </main>
    </HomeIntro>
  );
}
