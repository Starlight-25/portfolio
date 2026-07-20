"use client";

import useRevealOnScroll from "./useRevealOnScroll";
import styles from "./Divider.module.css";

// Start the grow slightly inside the viewport so it's actually seen
const REVEAL_OPTIONS = { rootMargin: "0px 0px -40px 0px" };

export default function Divider({ className = "" }) {
  const [ref, revealed] = useRevealOnScroll(REVEAL_OPTIONS);
  return (
    <hr
      ref={ref}
      className={[styles.divider, revealed ? styles.revealed : "", className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
