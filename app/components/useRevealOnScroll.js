"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is in view so entrance animations can replay:
 * revealed turns true once the element is `threshold` visible, and resets
 * to false when it fully leaves the viewport. Returns [ref, revealed, from]
 * where `from` is the side the element sits on while hidden ("below" or
 * "above"), so reveals can slide toward the direction of travel. Pass a
 * module-level constant as options so the observer isn't re-created on
 * every render.
 */
export default function useRevealOnScroll(options) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [from, setFrom] = useState("below");

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const { threshold = 0, ...rest } = options ?? {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          setRevealed(true);
        } else if (!entry.isIntersecting) {
          setRevealed(false);
          setFrom(entry.boundingClientRect.top > 0 ? "below" : "above");
        }
      },
      // Observe both edges: `threshold` gates the reveal, 0 catches the exit
      { ...rest, threshold: [0, threshold] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return [ref, revealed, from];
}
