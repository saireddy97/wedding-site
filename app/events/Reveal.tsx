"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Plays a rise-in when the element scrolls into view, so items lower on the page animate as the visitor reaches them.
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "waiting" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      return;
    }
    setState("waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={state === "idle" ? undefined : state === "shown" ? "reveal reveal-in" : "reveal"}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
