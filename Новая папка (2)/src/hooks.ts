import { useEffect, useState } from "react";

/** Плавное появление блоков при прокрутке */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const OPEN = [10, 10, 10, 10, 10, 9, 9]; // пн..вс
const CLOSE = 20;

export type Status = { open: boolean; text: string; today: number };

function compute(): Status {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Moscow",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const wd = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  const today = wd < 0 ? 0 : wd;
  const hour = parseInt(get("hour"), 10) % 24;
  const min = parseInt(get("minute"), 10) || 0;
  const now = hour + min / 60;
  const o = OPEN[today];
  const pad = (n: number) => String(n).padStart(2, "0");
  if (now >= o && now < CLOSE) return { open: true, today, text: `Сейчас открыто, до ${CLOSE}:00` };
  if (now < o) return { open: false, today, text: `Сейчас закрыто, откроемся сегодня в ${pad(o)}:00` };
  const next = OPEN[(today + 1) % 7];
  return { open: false, today, text: `Сейчас закрыто, откроемся завтра в ${pad(next)}:00` };
}

export function useStatus() {
  const [s, setS] = useState<Status>(() => compute());
  useEffect(() => {
    const id = window.setInterval(() => setS(compute()), 60000);
    return () => window.clearInterval(id);
  }, []);
  return s;
}
