"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SEEN_KEY = "home-intro-seen";

// Plays the doors-opening video once per visit, then shows the invitation.
// Skippable. Skipped for visitors who prefer reduced motion.
export function HomeIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"loading" | "playing" | "blocked" | "done">("loading");
  const videoRef = useRef<HTMLVideoElement>(null);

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
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage can be blocked. The intro will simply show again next time.
    }
    document.body.style.overflow = "";
    setPhase("done");
  }

  function tapToStart() {
    setPhase("playing");
    videoRef.current?.play().catch(() => setPhase("blocked"));
  }

  const showIntro = phase === "playing" || phase === "blocked";

  return (
    <>
      {showIntro ? (
        <div role="dialog" aria-modal="true" aria-label="Wedding invitation" className="fixed inset-0 z-50 bg-black">
          <video
            ref={videoRef}
            poster="/prelude/intro/door.webp"
            muted
            playsInline
            preload="auto"
            onEnded={finish}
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

          <button
            type="button"
            onClick={finish}
            className="absolute right-4 top-4 z-20 rounded-full border border-cream/70 bg-black/20 px-4 py-1.5 text-xs tracking-wide text-cream hover:bg-black/40"
          >
            Skip
          </button>
        </div>
      ) : null}

      <div className={phase === "loading" ? "invisible" : undefined}>{children}</div>
    </>
  );
}
