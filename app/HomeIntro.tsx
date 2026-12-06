"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SEEN_KEY = "home-intro-seen";

// Wooden doors that open to reveal the invitation. Shown once per visit, skippable,
// and skipped entirely for visitors who prefer reduced motion.
export function HomeIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"loading" | "closed" | "opening" | "done">("loading");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setPhase("done");
      return;
    }
    setPhase("closed");
    document.body.style.overflow = "hidden";
    return () => {
      if (timer.current) clearTimeout(timer.current);
      document.body.style.overflow = "";
    };
  }, []);

  function finish() {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage can be blocked. The intro will simply show again next time.
    }
    document.body.style.overflow = "";
    setPhase("done");
  }

  function openDoors() {
    if (phase !== "closed") return;
    setPhase("opening");
    timer.current = setTimeout(finish, 1800);
  }

  const showOverlay = phase === "closed" || phase === "opening";
  const opening = phase === "opening";

  return (
    <>
      {showOverlay ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation"
          className="fixed inset-0 z-50 overflow-hidden bg-[#2b1410]"
        >
          <div
            className="absolute inset-y-0 left-0 w-1/2 transition-transform duration-[1800ms] ease-in-out"
            style={{ transform: opening ? "translateX(-100%)" : "translateX(0)" }}
          >
            <Door side="left" />
          </div>
          <div
            className="absolute inset-y-0 right-0 w-1/2 transition-transform duration-[1800ms] ease-in-out"
            style={{ transform: opening ? "translateX(100%)" : "translateX(0)" }}
          >
            <Door side="right" />
          </div>

          <div
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-6 text-center transition-opacity duration-700 ${
              opening ? "opacity-0" : "opacity-100"
            }`}
          >
            <p className="font-display text-2xl italic text-[#f6dcd9]">Sai &amp; Harshitha invite you</p>
            <button
              type="button"
              onClick={openDoors}
              className="rounded-full bg-gold px-8 py-3 text-sm font-medium text-cream transition hover:bg-gold/90"
            >
              Open the invitation
            </button>
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute right-4 top-4 z-20 rounded-full border border-[#f6dcd9]/60 px-4 py-1.5 text-xs tracking-wide text-[#f6dcd9] hover:bg-white/10"
          >
            Skip
          </button>
        </div>
      ) : null}

      <div className={phase === "loading" ? "invisible" : undefined}>{children}</div>
    </>
  );
}

function Door({ side }: { side: "left" | "right" }) {
  return (
    <div
      className="relative h-full w-full"
      style={{
        background:
          "linear-gradient(170deg, #7a4128 0%, #53291a 55%, #3a1c12 100%)",
        boxShadow: side === "left" ? "inset -18px 0 30px rgba(0,0,0,0.35)" : "inset 18px 0 30px rgba(0,0,0,0.35)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-6 rounded-md border-2 border-[#8a5a33]/70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 46px)",
        }}
      />
      <div
        aria-hidden
        className={`absolute top-1/2 h-14 w-14 -translate-y-1/2 rounded-full border-4 border-[#d8b26a] bg-[#3a1c12] shadow-lg ${
          side === "left" ? "right-6" : "left-6"
        }`}
      />
    </div>
  );
}
