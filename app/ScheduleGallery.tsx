"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./wedding-schedule.module.css";

function cardStep(list: HTMLOListElement) {
  const [first, second] = list.children;
  if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return 0;
  return second.offsetLeft - first.offsetLeft;
}

function atEnd(list: HTMLOListElement) {
  return list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
}

export function ScheduleGallery({ children }: { children: ReactNode }) {
  const gallery = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const [activeCard, setActiveCard] = useState(0);
  const count = Children.count(children);

  useEffect(() => {
    const list = gallery.current;
    if (!list) return;

    const mobile = window.matchMedia("(max-width: 639px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let autoScrollTimer: number | undefined;

    function scheduleAdvance() {
      window.clearTimeout(autoScrollTimer);
      if (!list || !mobile.matches || reducedMotion.matches || document.hidden || atEnd(list)) return;
      autoScrollTimer = window.setTimeout(advance, 3000);
    }

    function advance() {
      if (!list) return;
      const bounds = list.getBoundingClientRect();
      const visibleHeight = Math.min(bounds.bottom, window.innerHeight) - Math.max(0, bounds.top);
      if (visibleHeight >= bounds.height / 2 && !list.querySelector("dialog[open], :focus-visible, :active")) {
        list.scrollBy({ left: cardStep(list), behavior: "smooth" });
      }
      scheduleAdvance();
    }

    function updatePosition() {
      if (!list) return;
      if (mobile.matches) {
        const step = cardStep(list);
        const index = step > 0 ? Math.round(list.scrollLeft / step) : 0;
        setActiveCard(Math.max(0, Math.min(count - 1, index)));
      } else {
        const start = list.scrollLeft <= 1;
        const end = atEnd(list);
        setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
      }
      scheduleAdvance();
    }

    const observer = new ResizeObserver(updatePosition);
    observer.observe(list);
    list.addEventListener("scroll", updatePosition, { passive: true });
    list.addEventListener("pointerdown", scheduleAdvance);
    mobile.addEventListener("change", updatePosition);
    reducedMotion.addEventListener("change", scheduleAdvance);
    document.addEventListener("visibilitychange", scheduleAdvance);
    updatePosition();
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updatePosition);
      list.removeEventListener("pointerdown", scheduleAdvance);
      mobile.removeEventListener("change", updatePosition);
      reducedMotion.removeEventListener("change", scheduleAdvance);
      document.removeEventListener("visibilitychange", scheduleAdvance);
      window.clearTimeout(autoScrollTimer);
    };
  }, [count]);

  function move(direction: -1 | 1) {
    const list = gallery.current;
    if (!list || (direction === -1 ? edges.start : edges.end)) return;
    list.scrollBy({ left: direction * cardStep(list) });
  }

  return (
    <div className={styles.gallery}>
      <ol ref={gallery} role="list" className={styles.galleryTrack}>
        {Children.map(children, (child, index) => (
          <li className={styles.galleryItem} data-active={index === activeCard}>
            {child}
          </li>
        ))}
      </ol>
      {count > 1 && (
        <div className={styles.galleryControls} hidden={edges.start && edges.end}>
          <button type="button" aria-label="Previous event" aria-disabled={edges.start} onClick={() => move(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="Next event" aria-disabled={edges.end} onClick={() => move(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
