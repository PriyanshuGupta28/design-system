"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently being read: the last element in
 * `ids` whose top has scrolled past the sticky-header offset. The offset is
 * read from <html> `scroll-padding-top` (set in styles/base.css), so anchor
 * jumps and the active state always agree.
 *
 * - At the bottom of the page the last id wins, so short final sections
 *   can still become active.
 * - A section the user jumps to (in-page link or URL hash) stays active even
 *   if it can't reach the top, until the user scrolls by hand again
 *   (wheel, touch or keyboard).
 */
export function useScrollSpy(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);
  const idsKey = ids.join("|");

  useEffect(() => {
    const sectionIds = idsKey ? idsKey.split("|") : [];
    if (sectionIds.length === 0) return;

    let frame = 0;
    let pinnedId: string | null = null;

    const pin = (id: string) => {
      if (!sectionIds.includes(id)) return;
      pinnedId = id;
      setActiveId(id);
    };
    const unpin = () => {
      pinnedId = null;
    };

    const update = () => {
      frame = 0;
      if (pinnedId) {
        setActiveId(pinnedId);
        return;
      }

      const root = document.documentElement;
      const offset =
        (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 1;

      const atBottom =
        window.innerHeight + window.scrollY >= root.scrollHeight - 2;
      if (atBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (link) pin(decodeURIComponent(link.getAttribute("href")!.slice(1)));
    };
    const onHashChange = () => pin(decodeURIComponent(location.hash.slice(1)));

    if (location.hash) onHashChange();
    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);
    // Manual scrolling releases a pinned section.
    window.addEventListener("wheel", unpin, { passive: true });
    window.addEventListener("touchstart", unpin, { passive: true });
    window.addEventListener("keydown", unpin);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", unpin);
      window.removeEventListener("touchstart", unpin);
      window.removeEventListener("keydown", unpin);
    };
  }, [idsKey]);

  return activeId;
}
