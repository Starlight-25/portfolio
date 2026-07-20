"use client";

import { useLayoutEffect } from "react";

// Shared wave clock: each reveal takes the next free slot
let lastSlot = 0;
const nextWaveDelay = (step) => {
  const now = performance.now();
  lastSlot = Math.max(now, lastSlot + step * 1000);
  return (lastSlot - now) / 1000;
};

/**
 * Staggers simultaneous reveals into one wave: elements revealing in the
 * same frame get increasing transition delays in DOM order, while an
 * element revealing on its own later starts immediately. Applies the delay
 * before paint so the transition never starts un-delayed.
 */
export default function useRevealWave(ref, revealed, step) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !step) return;
    el.style.transitionDelay = revealed ? `${nextWaveDelay(step)}s` : "0s";
  }, [ref, revealed, step]);
}
