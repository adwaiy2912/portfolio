import { useEffect, useState } from "react";

/**
 * useScrollSpy - observes elements with the supplied ids and returns the
 * id of the element currently dominant in the viewport. Used to highlight
 * the active TOC entry.
 *
 * `rootMargin` defaults to a band ~30 % from the top so a section becomes
 * "active" once its heading is comfortably visible, not as soon as it
 * intersects the very edge.
 */
export function useScrollSpy(
  ids: readonly string[],
  rootMargin = "-25% 0px -65% 0px",
): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length > 0) {
          intersecting.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          const first = intersecting[0];
          if (first) setActive(first.target.id);
        }
      },
      { rootMargin, threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, rootMargin]);

  return active;
}
