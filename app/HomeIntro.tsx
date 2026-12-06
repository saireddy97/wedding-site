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
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation"
          className="fixed inset-0 z-50 bg-[#1f0f0b] bg-cover bg-center"
          style={{ backgroundImage: "url(/prelude/intro/doorway.webp)" }}
        >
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

          {/* After the video, it holds on the last frame and the names appear directly over the doorway artwork. */}
          {phase === "ended" ? (
            <div className="fade-up absolute inset-0 z-10 flex flex-col items-center justify-start px-8 pt-[16%] text-center sm:pt-[13%]">
              <p className="text-[10px] uppercase tracking-[0.2em] text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                You are cordially invited
                <br />
                to the Wedding Celebration of
              </p>
              <p className="mt-3 whitespace-nowrap font-display text-3xl italic leading-tight text-maroon [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">
                Sai <span className="text-gold">&amp;</span> Harshitha
              </p>
              <button
                type="button"
                onClick={finish}
                className="mt-6 rounded-full bg-maroon px-6 py-2.5 text-sm font-medium text-cream shadow-lg transition hover:bg-maroon/90"
              >
                View invitation
              </button>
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
