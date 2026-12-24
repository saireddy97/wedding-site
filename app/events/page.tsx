import type { Metadata } from "next";
import { PRELUDE_EVENTS } from "../../lib/prelude-events";
import { EventList } from "./EventList";
import { WeddingHeader } from "../WeddingHeader";
import headingStyles from "../wedding-schedule.module.css";

export const metadata: Metadata = {
  title: "Events | Sai & Harshitha",
  robots: { index: false, follow: false },
};

// The events are open to anyone with the link. No sign-in is needed.
export default function EventsPage() {
  return (
    <>
      <WeddingHeader current="events" />
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-12 sm:px-6">
        <header className={headingStyles.heading}>
          <h1 className="font-display">Events</h1>
        </header>

        <section aria-label="Events" className="mx-auto mt-10 max-w-md sm:max-w-lg">
          <EventList events={PRELUDE_EVENTS} />
        </section>
      </main>
    </>
  );
}
