"use client";

import styles from "./ShinyButton.module.css";

// Anchor the hover ripple where the cursor enters (and leaves)
const setRippleOrigin = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ripple-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--ripple-y", `${e.clientY - rect.top}px`);
};

/**
 * Shiny blue action surface: diagonal gradient with a top sheen, inner
 * white glow, outer blue halo, recurring shimmer sweep, and a green
 * ripple growing from the cursor on hover. Renders the element given by
 * `as` (default button) and forwards remaining props; shape, sizing, and
 * layout come from the consumer's className — the effect layers sit
 * behind the content (negative z-index within an isolated context), so
 * any children work unchanged.
 */
export default function ShinyButton({
  as: Tag = "button",
  className = "",
  children,
  ...rest
}) {
  return (
    <Tag
      {...rest}
      className={className ? `${styles.shiny} ${className}` : styles.shiny}
      onMouseEnter={setRippleOrigin}
      onMouseLeave={setRippleOrigin}
    >
      {children}
    </Tag>
  );
}
