"use client";

import { useEffect, useState } from "react";
import styles from "./couple-hero.module.css";

export function Countdown({ target }: { target: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  const deadline = Date.parse(target);

  useEffect(() => {
    const update = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) clearInterval(id);
    };
    const id = setInterval(update, 1000);
    update();
    return () => clearInterval(id);
  }, [deadline]);

  const seconds = remaining ?? 0;
  const units = [
    { label: "Days", value: Math.floor(seconds / 86_400) },
    { label: "Hours", value: Math.floor(seconds / 3_600) % 24 },
    { label: "Minutes", value: Math.floor(seconds / 60) % 60 },
    { label: "Seconds", value: seconds % 60 },
  ];

  return (
    <div role="timer" aria-label="Time until the wedding">
      {remaining === 0 ? <p className={styles.countdownComplete}>The wedding day is here</p> : (
        <dl className={styles.clock}>
          {units.map(({ label, value }) => (
            <div key={label} className={styles.unit}>
              <dt>{label}</dt>
              <dd className="font-display">
                <span key={remaining === null ? "pending" : value} className={styles.countdownValue}>
                  {remaining === null ? "–" : String(value).padStart(2, "0")}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

// Shares the invitation link. Uses the native share sheet where it exists, otherwise copies the link.
export function ShareButtons({ url, text }: { url: string; text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked. Nothing else to do.
    }
  }

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;

  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-maroon/40 px-5 py-2 text-sm font-medium text-maroon transition hover:bg-maroon/5"
      >
        Share on WhatsApp
      </a>
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-maroon/40 px-5 py-2 text-sm font-medium text-maroon transition hover:bg-maroon/5"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
