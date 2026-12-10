"use client";

import { useEffect, useRef } from "react";

/**
 * How far down the page you are, drawn as a line along the header's lower edge
 * with a registration mark at its end. Updates the DOM directly once per frame
 * (no React state), so scrolling stays cheap.
 */
export function HeaderProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  const mark = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
      if (mark.current) {
        mark.current.style.left = `${progress * 100}%`;
        mark.current.style.opacity = progress > 0.002 ? "1" : "0";
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px">
      <span ref={bar} className="absolute inset-0 origin-left bg-foreground" style={{ transform: "scaleX(0)" }} />
      <span ref={mark} className="absolute -top-[5px] size-[11px] -translate-x-1/2 opacity-0 transition-opacity duration-fast" style={{ left: 0 }}>
        <svg viewBox="0 0 11 11" className="size-full text-foreground">
          <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" fill="none" />
        </svg>
      </span>
    </div>
  );
}
