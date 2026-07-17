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
 * moveTo(el, { instant }) and hide().
 */
export default function SlidingPill({ className, ref }) {
  const pillRef = useRef(null);
  const visibleRef = useRef(false);
  const lastXRef = useRef(0);
  const settleRef = useRef(null);

  useEffect(() => () => clearTimeout(settleRef.current), []);

  const moveTo = useCallback((el, { instant = false } = {}) => {
    const pill = pillRef.current;
    if (!pill || !el) return;
    const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = el;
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
      setTransform(pill, x, y, 0.7, 0.7);
      void pill.offsetWidth;
      pill.style.transition = "";
      setTransform(pill, x, y);
    } else {
      // Liquid squash & stretch along the direction of travel
      const stretch = Math.min(Math.abs(x - lastXRef.current) / 400, 0.25);
      setTransform(pill, x, y, 1 + stretch, 1 - stretch * 0.6);
      settleRef.current = setTimeout(() => setTransform(pill, x, y), 200);
    }
    lastXRef.current = x;
    visibleRef.current = true;
    pill.classList.add(styles.visible);
  }, []);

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
