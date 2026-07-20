"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveals an element once, the first time it scrolls into view. Returns
 * [ref, revealed]; pass a module-level constant as options so the observer
 * isn't re-created on every render.
 */
export default function useRevealOnScroll(options) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return [ref, revealed];
}
