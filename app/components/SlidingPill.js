"use client";

import { useCallback, useEffect, useImperativeHandle, useRef } from "react";
import styles from "./SlidingPill.module.css";

const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";

const setTransform = (el, x, y, sx = 1, sy = 1) => {
  el.style.transform = `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
};

/**
 * Absolutely-positioned pill that slides between elements of a positioned
 * container, with a liquid squash & stretch. Drive it through the ref:
 * moveTo(el, { instant }) and hide(). appearScale sets the scale the pill
 * grows from on its first appearance (0 = inflates like a bubble).
 */
export default function SlidingPill({ className, ref, appearScale = 0.7 }) {
  const pillRef = useRef(null);
  const visibleRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const settleRef = useRef(null);

  useEffect(() => () => clearTimeout(settleRef.current), []);

  const moveTo = useCallback((el, { instant = false } = {}) => {
    const pill = pillRef.current;
    if (!pill || !el) return;
    const { offsetWidth: w, offsetHeight: h } = el;
    // Accumulate offsets up to the pill's positioned container: an ancestor
    // with an active transform (e.g. the entrance animation on the <li>)
    // becomes el's offsetParent, so a bare offsetLeft would be re-based to
    // that ancestor and misplace the pill over the first link.
    const container = pill.offsetParent;
    let x = 0;
    let y = 0;
    for (let node = el; node && node !== container; node = node.offsetParent) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    const last = lastRef.current;
    // Already shown at this exact spot and size: bail out so redundant calls
    // (e.g. ResizeObserver's initial fire) don't cancel an in-flight transition
    if (visibleRef.current && x === last.x && y === last.y && w === last.w && h === last.h) {
      return;
    }
    const reduceMotion = window.matchMedia(REDUCE_MOTION).matches;
    pill.style.width = `${w}px`;
    pill.style.height = `${h}px`;
    clearTimeout(settleRef.current);

    if (instant || reduceMotion) {
      pill.style.transition = "none";
      setTransform(pill, x, y);
      void pill.offsetWidth;
      pill.style.transition = "";
    } else if (!visibleRef.current) {
      // First appearance: grow in place instead of sliding from a stale spot
      pill.style.transition = "none";
      setTransform(pill, x, y, appearScale, appearScale);
      void pill.offsetWidth;
      pill.style.transition = "";
      setTransform(pill, x, y);
    } else {
      // Liquid squash & stretch along the direction of travel
      const stretch = Math.min(Math.abs(x - last.x) / 400, 0.25);
      setTransform(pill, x, y, 1 + stretch, 1 - stretch * 0.6);
      settleRef.current = setTimeout(() => setTransform(pill, x, y), 200);
    }
    lastRef.current = { x, y, w, h };
    visibleRef.current = true;
    pill.classList.add(styles.visible);
  }, [appearScale]);

  const hide = useCallback(() => {
    clearTimeout(settleRef.current);
    pillRef.current?.classList.remove(styles.visible);
    visibleRef.current = false;
  }, []);

  useImperativeHandle(ref, () => ({ moveTo, hide }), [moveTo, hide]);

  return (
    <span
      ref={pillRef}
      className={className ? `${styles.pill} ${className}` : styles.pill}
      aria-hidden="true"
    />
  );
}
