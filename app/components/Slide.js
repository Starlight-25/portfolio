"use client";

import useRevealOnScroll from "./useRevealOnScroll";
import useRevealWave from "./useRevealWave";
import styles from "./Slide.module.css";

const SCROLL_OPTIONS = { threshold: 0.3 };

/**
 * Slides its content into place with a fade from the given side ("left"
 * or "right"). Renders the element given by `as` (default div). By
 * default the slide plays once on mount; with `whenVisible` it plays when
 * the element scrolls into view and replays on every return. Pass
 * `stagger` (seconds) to chain simultaneous reveals into one wave.
 */
export default function Slide({
  as: Tag = "div",
  from = "left",
  duration = 0.6,
  delay = 0,
  whenVisible = false,
  stagger = 0,
  className = "",
  children,
  ...rest
}) {
  const [ref, revealed] = useRevealOnScroll(SCROLL_OPTIONS);
  useRevealWave(ref, revealed, whenVisible ? stagger : 0);

  const side = from === "right" ? styles.fromRight : styles.fromLeft;

  if (whenVisible) {
    return (
      <Tag
        {...rest}
        ref={ref}
        className={[styles.slideScroll, side, revealed ? styles.revealed : "", className]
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
      {...rest}
      className={[styles.slide, side, className].filter(Boolean).join(" ")}
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
