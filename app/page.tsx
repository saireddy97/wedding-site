import Link from "next/link";
import { HomeIntro } from "./HomeIntro";
import { PRELUDE_EVENTS } from "../lib/prelude-events";
import { formatDate } from "./events/event-parts";

// Small lamp and temple-line drawing, drawn here in code.
function Lamp() {
  return (
    <svg viewBox="0 0 120 90" className="mx-auto h-20 w-28" aria-hidden>
      <path d="M26 58 H94 Q92 74 60 76 Q28 74 26 58 Z" fill="#b8892f" />
      <rect x="54" y="42" width="12" height="16" fill="#b8892f" />
      <path d="M60 14 C68 24 68 32 60 40 C52 32 52 24 60 14 Z" fill="#e8a33d" />
      <path d="M60 22 C64 28 64 33 60 37 C56 33 56 28 60 22 Z" fill="#fff3c4" />
      <path d="M8 84 Q60 70 112 84" fill="none" stroke="#b8892f" strokeWidth="1.5" />
    </svg>
  );
}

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
        <section className="mx-auto max-w-md">
          <Lamp />
          <div className="rounded-[2rem] border border-gold/50 bg-[#fbe7e4] px-6 py-10 shadow-sm">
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
          <p className="mt-8 font-display text-xl italic text-maroon/80">Sharing our happiness</p>
        </section>

        <section className="mx-auto mt-16 max-w-md">
          <h2 className="font-display text-5xl italic text-maroon">Thank You</h2>
          <p className="mt-5 text-sm leading-relaxed text-maroon/80">
            Your presence and blessings will make our day complete. Thank you for being part of our story.
          </p>
          <p className="mt-8 font-display text-xl italic text-maroon">With love, Sai &amp; Harshitha</p>
        </section>
      </main>
    </HomeIntro>
  );
}
