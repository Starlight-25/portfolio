"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./Navbar.module.css";

export default function NavLinks({ links }) {
  const listRef = useRef(null);
  const glassRef = useRef(null);
  const visibleRef = useRef(false);
  const lastXRef = useRef(0);
  const settleRef = useRef(null);

  useEffect(() => () => clearTimeout(settleRef.current), []);

  const setTransform = (glass, x, y, sx = 1, sy = 1) => {
    glass.style.transform = `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
  };

  const moveTo = (el) => {
    const glass = glassRef.current;
    if (!glass) return;
    const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = el;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    glass.style.width = `${w}px`;
    glass.style.height = `${h}px`;
    clearTimeout(settleRef.current);

    if (!visibleRef.current) {
      // First appearance: grow in place instead of sliding from a stale spot
      glass.style.transition = "none";
      setTransform(glass, x, y, reduceMotion ? 1 : 0.7, reduceMotion ? 1 : 0.7);
      void glass.offsetWidth;
      glass.style.transition = "";
      setTransform(glass, x, y);
      visibleRef.current = true;
    } else if (reduceMotion) {
      setTransform(glass, x, y);
    } else {
      // Liquid squash & stretch along the direction of travel
      const stretch = Math.min(Math.abs(x - lastXRef.current) / 400, 0.25);
      setTransform(glass, x, y, 1 + stretch, 1 - stretch * 0.6);
      settleRef.current = setTimeout(() => setTransform(glass, x, y), 200);
    }
    lastXRef.current = x;
    glass.classList.add(styles.glassVisible);
  };

  const hide = () => {
    clearTimeout(settleRef.current);
    glassRef.current?.classList.remove(styles.glassVisible);
    visibleRef.current = false;
  };

  return (
    <ul className={styles.links} ref={listRef} onMouseLeave={hide}>
      <span className={styles.glass} ref={glassRef} aria-hidden="true" />
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className={styles.link}
            onMouseEnter={(e) => moveTo(e.currentTarget)}
            onFocus={(e) => moveTo(e.currentTarget)}
            onBlur={(e) => {
              if (!listRef.current?.contains(e.relatedTarget)) hide();
            }}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
