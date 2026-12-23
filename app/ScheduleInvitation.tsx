"use client";

import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import styles from "./wedding-schedule.module.css";

function InviteAction({ href, label, unavailable }: { href: string | null; label: string; unavailable: string }) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.inviteAction}>
      {label}
    </a>
  ) : (
    <button type="button" disabled className={styles.inviteAction}>
      {label}
      <small>{unavailable}</small>
    </button>
  );
}

export function ScheduleInvitation({ children, invite, summary, title, calendarUrl, directionsUrl }: {
  children: ReactNode;
  invite: { src: string; width: number; height: number };
  summary: string;
  title: string;
  calendarUrl: string | null;
  directionsUrl: string | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const headingId = useId();
  const summaryId = useId();

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={`Open ${title} invitation`}
        aria-haspopup="dialog"
        className={styles.tile}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={headingId}
        aria-describedby={summaryId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div>
          <h3 id={headingId} className="sr-only">{title} invitation</h3>
          <p id={summaryId} className="sr-only">{summary}</p>
          <div className={styles.inviteArtwork}>
            <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Close invitation">
              <span aria-hidden="true">×</span>
            </button>
            {open ? (
              <Image
                {...invite}
                alt={`Original ${title} invitation`}
                sizes="(max-width: 640px) calc(100vw - 1.5rem), 608px"
                loading="eager"
                className={styles.invite}
              />
            ) : null}
          </div>
          <footer className={styles.inviteActions}>
            <InviteAction href={calendarUrl} label="Add to calendar" unavailable="Time to be announced" />
            <InviteAction href={directionsUrl} label="Get directions" unavailable="Venue to be announced" />
          </footer>
        </div>
      </dialog>
    </>
  );
}
