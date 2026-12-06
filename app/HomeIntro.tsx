"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Plays the doors-opening video each time the home page loads, then shows the invitation.
// Skippable. Skipped for visitors who prefer reduced motion.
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
          className={`fixed inset-0 z-50 overflow-hidden bg-[#1f0f0b] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "leaving" ? "-translate-y-full" : "translate-y-0"
          }`}
        >
          {/* Ambient backdrop: the door artwork itself, blurred and enlarged, so the edges match the scene
              instead of pairing it with a different piece of art. */}
          <div
            aria-hidden
            className="absolute inset-0 scale-110 bg-cover bg-center blur-3xl brightness-[0.45]"
            style={{ backgroundImage: "url(/prelude/intro/door.webp)" }}
          />

          {/* The frame: locked to the video's own aspect ratio on wider screens, so the text and buttons
              below always line up with the doorway artwork instead of the full (wider) viewport. */}
          <div className="relative z-[1] mx-auto flex h-full w-full items-center justify-center sm:aspect-[9/16] sm:w-auto">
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

            {/* After the video, it holds on the last frame and the names appear directly over the doorway artwork. */}
            {phase === "ended" || phase === "leaving" ? (
              <div className="fade-up absolute inset-0 flex flex-col items-center justify-start px-8 pt-[16%] text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                  You are cordially invited
                  <br />
                  to the Wedding Celebration of
                </p>
                <p className="mt-3 whitespace-nowrap font-display text-3xl italic leading-tight text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                  Sai <span className="text-gold">&amp;</span> Harshitha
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
      ) : null}

      <div className={phase === "loading" ? "invisible" : undefined}>{children}</div>
    </>
  );
}
