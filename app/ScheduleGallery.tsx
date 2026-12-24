"use client";

import { Children, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import styles from "./wedding-schedule.module.css";

export function ScheduleGallery({ children, previews }: { children: ReactNode; previews: readonly ReactNode[] }) {
  const gallery = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const count = previews.length;
  const copies = count > 1 ? 2 : 0;

  function centerCard(card: Element | undefined) {
    const list = gallery.current;
    if (!list || !(card instanceof HTMLElement)) return;
    list.scrollTo({
      left: card.offsetLeft - (list.clientWidth - card.offsetWidth) / 2,
      behavior: "instant",
    });
  }

  useLayoutEffect(() => {
    const list = gallery.current;
    if (!list) return;

    const mobile = window.matchMedia("(max-width: 639px)");
    let timeout: number | undefined;

    function updateEdges() {
      if (!list || mobile.matches) return;
      const start = list.scrollLeft <= 1;
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    }

    function wrap() {
      if (!list || !mobile.matches || !copies) return;
      const first = list.children[copies];
      const second = list.children[copies + 1];
      if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;
      const step = second.offsetLeft - first.offsetLeft;
      if (step <= 0) return;

      const firstCenter = first.offsetLeft - (list.clientWidth - first.offsetWidth) / 2;
      const index = Math.round((list.scrollLeft - firstCenter) / step);
      if (index >= 0 && index < count) return;

      const wrappedIndex = (index + count) % count;
      centerCard(list.children[copies + wrappedIndex]);
    }

    function onScroll() {
      updateEdges();
      if (list && !("onscrollend" in list)) {
        window.clearTimeout(timeout);
        timeout = window.setTimeout(wrap, 180);
      }
    }

    function reset() {
      if (!list) return;
      if (mobile.matches) {
        centerCard(list.children[copies]);
      } else {
        list.scrollTo({ left: 0, behavior: "instant" });
        updateEdges();
      }
    }

    const observer = new ResizeObserver(updateEdges);
    observer.observe(list);
    list.addEventListener("scroll", onScroll, { passive: true });
    list.addEventListener("scrollend", wrap);
    mobile.addEventListener("change", reset);
    reset();
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", onScroll);
      list.removeEventListener("scrollend", wrap);
      mobile.removeEventListener("change", reset);
      window.clearTimeout(timeout);
    };
  }, [copies, count]);

  function move(direction: -1 | 1) {
    const list = gallery.current;
    if (!list || (direction === -1 ? edges.start : edges.end)) return;
    const first = list.children[copies];
    const second = list.children[copies + 1];
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;
    list.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  function renderPreview(index: number, key: number) {
    return (
      <li key={key} className={`${styles.galleryItem} ${styles.loopPreview}`} aria-hidden="true">
        <button
          type="button"
          tabIndex={-1}
          className={styles.tile}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            const card = gallery.current?.children[copies + index];
            centerCard(card);
            const trigger = card?.querySelector<HTMLElement>("button, a");
            trigger?.focus({ preventScroll: true });
            trigger?.click();
          }}
        >
          {previews[index]}
        </button>
      </li>
    );
  }

  return (
    <div className={styles.gallery}>
      <ol ref={gallery} role="list" className={styles.galleryTrack}>
        {copies > 0 && [count - 2, count - 1].map((index) => renderPreview(index, index - count))}
        {Children.map(children, (child) => <li className={styles.galleryItem}>{child}</li>)}
        {copies > 0 && [0, 1].map((index) => renderPreview(index, index + count))}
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
