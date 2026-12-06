"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Plays the doors-opening video each time the home page loads, then shows the invitation.
// Skippable. Skipped for visitors who prefer reduced motion.
export function HomeIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"loading" | "playing" | "blocked" | "ended" | "done">("loading");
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

  function tapToStart() {
    setPhase("playing");
    videoRef.current?.play().catch(() => setPhase("blocked"));
  }

  const showIntro = phase === "playing" || phase === "blocked" || phase === "ended";

  return (
    <>
      {showIntro ? (
        <div role="dialog" aria-modal="true" aria-label="Wedding invitation" className="fixed inset-0 z-50 bg-[#1f0f0b]">
          <video
            ref={videoRef}
            poster="/prelude/intro/door.webp"
            muted
            playsInline
            preload="auto"
            onEnded={() => setPhase("ended")}
            onError={finish}
            className="h-full w-full object-cover sm:object-contain"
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

          {/* After the video, it holds on the last frame and the names appear over the doorway. */}
          {phase === "ended" ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center p-6">
              <div className="fade-up w-full max-w-[280px] rounded-t-[140px] rounded-b-2xl border-2 border-gold bg-[#fbf3e8] px-5 pb-6 pt-10 text-center shadow-2xl ring-4 ring-[#8a5a33]/40">
                <p className="text-[9px] uppercase tracking-[0.2em] text-maroon">
                  You are cordially invited
                  <br />
                  to the
                </p>
                <p className="mt-1.5 font-display text-base italic text-maroon">
                  Wedding Celebration
                </p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-maroon">of</p>
                <p className="mt-2 whitespace-nowrap font-display text-2xl italic leading-tight text-maroon">
                  Sai <span className="text-gold">&amp;</span> Harshitha
                </p>
                <button
                  type="button"
                  onClick={finish}
                  className="mt-6 rounded-full bg-maroon px-6 py-2.5 text-sm font-medium text-cream transition hover:bg-maroon/90"
                >
                  View invitation
                </button>
              </div>
            </div>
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
