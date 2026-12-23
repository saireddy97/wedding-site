"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import styles from "./wedding-schedule.module.css";

export function ScheduleGallery({ children, titles }: { children: ReactNode; titles: string[] }) {
  const gallery = useRef<HTMLOListElement>(null);
  const swipe = useRef<{ pointer: number; x: number; y: number; horizontal: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [mobile, setMobile] = useState(false);
  const [selected, setSelected] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: true });
  const eventCount = titles.length;
  const active = Math.min(selected, eventCount - 1);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setMobile(query.matches);
    query.addEventListener("change", update);
    update();
    return () => query.removeEventListener("change", update);
  }, []);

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

  function startSwipe(event: PointerEvent<HTMLOListElement>) {
    suppressClick.current = false;
    if (!mobile || eventCount < 2 || !event.isPrimary || event.pointerType === "mouse" ||
      (event.target instanceof Element && event.target.closest("dialog"))) return;
    swipe.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, horizontal: false };
  }

  function dragSwipe(event: PointerEvent<HTMLOListElement>) {
    const gesture = swipe.current;
    if (!gesture || gesture.pointer !== event.pointerId) return;
    const distance = event.clientX - gesture.x;
    if (!gesture.horizontal) {
      const vertical = Math.abs(event.clientY - gesture.y);
      if (vertical > 8 && vertical >= Math.abs(distance)) {
        swipe.current = null;
        return;
      }
      if (Math.abs(distance) < 8) return;
      gesture.horizontal = true;
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "";
    }
    const atEdge = distance > 0 ? active === 0 : active === eventCount - 1;
    const offset = atEdge ? distance * .22 : distance;
    event.currentTarget.style.setProperty("--swipe-x", `${offset}px`);
  }

  function finishSwipe(event: PointerEvent<HTMLOListElement>) {
    const gesture = swipe.current;
    if (!gesture || gesture.pointer !== event.pointerId) return;
    swipe.current = null;
    delete event.currentTarget.dataset.dragging;
    event.currentTarget.style.removeProperty("--swipe-x");
    if (!gesture.horizontal || event.type !== "pointerup") return;
    const distance = event.clientX - gesture.x;
    if (Math.abs(distance) < Math.min(64, event.currentTarget.clientWidth * .18)) return;
    setSelected(Math.max(0, Math.min(eventCount - 1, active + (distance < 0 ? 1 : -1))));
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.galleryViewport}>
        <ol
          ref={gallery}
          role="list"
          className={styles.galleryTrack}
          style={{ "--slide-offset": `${active * -100}%` } as CSSProperties}
          onPointerDown={startSwipe}
          onPointerMove={dragSwipe}
          onPointerUp={finishSwipe}
          onPointerCancel={finishSwipe}
          onLostPointerCapture={(event) => {
            if (event.target === event.currentTarget) finishSwipe(event);
          }}
          onClickCapture={(event) => {
            if (!suppressClick.current || event.detail === 0) return;
            suppressClick.current = false;
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          {Children.map(children, (child, index) => (
            <li className={styles.galleryItem} inert={mobile && index !== active}>{child}</li>
          ))}
        </ol>
      </div>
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
      {eventCount > 1 && (
        <div className={styles.galleryDots} role="group" aria-label="Choose an event">
          {titles.map((title, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show ${title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setSelected(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
