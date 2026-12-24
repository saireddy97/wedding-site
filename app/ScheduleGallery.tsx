"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./wedding-schedule.module.css";

export function ScheduleGallery({ children, eventCount }: { children: ReactNode; eventCount: number }) {
  const gallery = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const list = gallery.current;
    if (!list) return;

    function updateEdges() {
      if (!list) return;
      const start = list.scrollLeft <= 1;
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    }

    const observer = new ResizeObserver(updateEdges);
    observer.observe(list);
    list.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updateEdges);
    };
  }, [eventCount]);

  function move(direction: -1 | 1) {
    const list = gallery.current;
    if (!list || (direction === -1 ? edges.start : edges.end)) return;
    const [first, second] = list.children;
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;
    list.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  return (
    <div className={styles.gallery}>
      <ol ref={gallery} role="list" className={styles.galleryTrack}>
        {Children.map(children, (child) => <li className={styles.galleryItem}>{child}</li>)}
      </ol>
      {eventCount > 1 && (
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
