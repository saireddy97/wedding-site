"use client";

import { useEffect, useState } from "react";

// Countdown to the wedding. Renders nothing until mounted, so the server and browser HTML match.
export function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return <div className="h-20" aria-hidden />;

  const diff = Math.max(0, new Date(target).getTime() - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="mt-8 grid grid-cols-4 gap-2" aria-label={`${days} days until the wedding`}>
      {units.map((u) => (
        <div key={u.label} className="rounded-xl border border-gold/50 bg-[#fbf3e8] py-3">
          <p className="font-display text-3xl leading-none text-maroon">{String(u.value).padStart(2, "0")}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-maroon/70">{u.label}</p>
        </div>
      ))}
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
