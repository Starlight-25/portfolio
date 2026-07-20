"use client";

import useRevealOnScroll from "./useRevealOnScroll";
import styles from "./Pop.module.css";

const SCROLL_OPTIONS = { threshold: 0.4 };

/**
 * Pops its content in with the springy scale used by the navbar logo.
 * Renders the element given by `as` (default span). By default the pop
 * plays once on mount; with `whenVisible` it plays when the element
 * scrolls into view and replays on every return. Stagger a list by
 * passing increasing `delay` values.
 */
export default function Pop({
  as: Tag = "span",
  duration = 0.55,
  delay = 0,
  whenVisible = false,
  className = "",
  children,
}) {
  const [ref, revealed] = useRevealOnScroll(SCROLL_OPTIONS);

  if (whenVisible) {
    return (
      <Tag
        ref={ref}
        className={[styles.popScroll, revealed ? styles.revealed : "", className]
          .filter(Boolean)
          .join(" ")}
        style={{ transitionDuration: `${duration}s`, transitionDelay: `${delay}s` }}
      >
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={`${styles.pop} ${className}`.trim()}
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
