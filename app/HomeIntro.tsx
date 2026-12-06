"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Plays the doors-opening video each time the home page loads, then shows the invitation.
// Visitors who prefer reduced motion go straight to the page.
export function HomeIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"loading" | "playing" | "blocked" | "ended" | "leaving" | "done">("loading");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      return;
    }
    setPhase("playing");
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Some phones block autoplay. In that case the visitor taps to start.
  useEffect(() => {
    if (phase !== "playing") return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setPhase("blocked"));
  }, [phase]);

  function finish() {
    document.body.style.overflow = "";
    videoRef.current?.pause();
    setPhase("done");
  }

  // Slides the doors overlay smoothly up and out of the way, then hands off to the page.
  function startLeave() {
    setPhase((p) => (p === "ended" ? "leaving" : p));
  }

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = setTimeout(finish, 700);
    return () => clearTimeout(timer);
  }, [phase]);

  function tapToStart() {
    setPhase("playing");
    videoRef.current?.play().catch(() => setPhase("blocked"));
  }

  // Once the doors have opened, scrolling (or a down-arrow key, or tapping the hint) smoothly moves on to the invitation.
  useEffect(() => {
    if (phase !== "ended") return;
    let touchStartY = 0;

    function onWheel(e: WheelEvent) {
      if (e.deltaY > 0) startLeave();
    }
    function onTouchStart(e: TouchEvent) {
      touchStartY = e.touches[0]?.clientY ?? 0;
    }
    function onTouchMove(e: TouchEvent) {
      const y = e.touches[0]?.clientY ?? touchStartY;
      if (touchStartY - y > 24) startLeave();
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") startLeave();
    }

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase]);

  const showIntro = phase === "playing" || phase === "blocked" || phase === "ended" || phase === "leaving";

  return (
    <>
      {showIntro ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation"
          className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#1f0f0b] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:bg-[#f1e7d4] ${
            phase === "leaving" ? "-translate-y-full" : "translate-y-0"
          }`}
        >
          {/* Mobile uses only the full-screen video; desktop keeps the doorway and video in one frame. */}
          <div className="relative h-full w-full overflow-hidden md:aspect-video md:h-auto md:max-h-full" style={{ width: "min(100vw, 177.78svh)" }}>
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-cover bg-center md:block"
              style={{ backgroundImage: "url(/prelude/intro/doorway.webp)" }}
            />

            {/* Cover the mobile screen; on desktop, fill the doorway opening. */}
            <div className="absolute inset-0 z-[1] overflow-hidden md:left-1/2 md:top-1/2 md:inset-auto md:h-full md:aspect-[3/5] md:-translate-x-1/2 md:-translate-y-1/2">
              <video
                ref={videoRef}
                poster="/prelude/intro/door.webp"
                muted
                playsInline
                preload="auto"
                onEnded={() => setPhase("ended")}
                onError={finish}
                className="h-full w-full object-cover"
              >
                {/* MP4 first for iPhones and older browsers, WebM for the rest. */}
                <source src="/prelude/intro/opening.mp4" type="video/mp4" />
                <source src="/prelude/intro/opening.webm" type="video/webm" />
              </video>

              {phase === "blocked" ? (
                <button
                  type="button"
                  onClick={tapToStart}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 font-display text-2xl italic text-cream"
                >
                  Tap to open the invitation
                </button>
              ) : null}

              {/* After the video, names appear over its final frame. */}
              {phase === "ended" || phase === "leaving" ? (
                <div className="fade-up absolute inset-x-0 top-[32%] flex flex-col items-center px-4 text-center md:px-8">
                  <p className="font-display text-[12px] leading-tight tracking-[0.08em] text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                    You are cordially invited
                  </p>
                  <p className="font-display text-[12px] leading-tight tracking-[0.08em] text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                    to the
                  </p>
                  <p className="mt-3 font-display text-2xl font-medium not-italic leading-none text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                    Wedding
                  </p>
                  <div className="mt-1.5 flex w-28 items-center gap-2 text-[10px] leading-none text-gold">
                    <span className="h-px flex-1 bg-gold" />
                    <span>of</span>
                    <span className="h-px flex-1 bg-gold" />
                  </div>
                  <p className="mt-3 font-display text-3xl italic leading-none text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                    Sai
                  </p>
                  <p className="font-display text-xl italic leading-none text-gold">&amp;</p>
                  <p className="font-display text-3xl italic leading-none text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                    Harshitha
                  </p>
                </div>
              ) : null}

              {phase === "ended" ? (
                <button
                  type="button"
                  onClick={startLeave}
                  aria-label="Scroll down to view the invitation"
                  className="absolute inset-x-0 bottom-8 flex animate-bounce flex-col items-center gap-1 text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]"
                >
                  <span className="text-[10px] uppercase tracking-[0.25em]">Scroll down</span>
                  <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className={phase === "loading" ? "invisible" : undefined}>{children}</div>
    </>
  );
}
