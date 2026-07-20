"use client";

import { useRef } from "react";
import useRevealOnScroll from "./useRevealOnScroll";
import useRevealWave from "./useRevealWave";
import styles from "./Reveal.module.css";

const SCROLL_OPTIONS = { threshold: 0.5 };

/**
 * Unveils its content with an animated clip-path, like the navbar name:
 * left to right by default, or from the middle toward both edges with
 * from="center". Renders the element given by `as` (default span) so block
 * titles and inline spans both work without an extra wrapper. By default
 * the unveiling plays once on mount; with `whenVisible` it plays when the
 * element scrolls into view and replays on every return.
 */
export default function Reveal({
  as: Tag = "span",
  from = "left",
  duration = 0.7,
  delay = 0,
  whenVisible = false,
  stagger = 0,
  className = "",
  children,
}) {
  const [ref, revealed] = useRevealOnScroll(SCROLL_OPTIONS);
  const innerRef = useRef(null);
  useRevealWave(innerRef, revealed, whenVisible ? stagger : 0);
  const center = from === "center" ? styles.fromCenter : "";

  if (whenVisible) {
    // The clip lives on an inner wrapper: Chromium applies a target's own
    // clip-path to the intersection geometry, so a fully-clipped observed
    // element would report ratio 0 forever and never reveal itself
    return (
      <Tag ref={ref} className={className}>
        <span
          ref={innerRef}
          className={[styles.revealScroll, center, revealed ? styles.revealed : ""]
            .filter(Boolean)
            .join(" ")}
          style={{ transitionDuration: `${duration}s`, transitionDelay: `${delay}s` }}
        >
          {children}
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      className={[styles.reveal, center, className].filter(Boolean).join(" ")}
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
