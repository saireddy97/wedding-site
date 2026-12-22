"use client";

import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import styles from "./wedding-schedule.module.css";

export function ScheduleInvitation({ children, invite, summary, title }: {
  children: ReactNode;
  invite: { src: string; width: number; height: number };
  summary: string;
  title: string;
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
        <div className={styles.invitePanel}>
          <header className={styles.dialogHeader}>
            <h3 id={headingId} className="font-display">{title} invitation</h3>
            <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Close invitation">
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <p id={summaryId} className="sr-only">{summary}</p>
          {open ? (
            <Image
              {...invite}
              alt={`Original ${title} invitation`}
              sizes="(max-width: 560px) calc(100vw - 2rem), 528px"
              loading="eager"
              className={styles.invite}
            />
          ) : null}
        </div>
      </dialog>
    </>
  );
}
