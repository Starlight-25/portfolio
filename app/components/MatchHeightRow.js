"use client";

import { useEffect, useRef, useState } from "react";
import useRevealOnScroll from "./useRevealOnScroll";
import styles from "./MatchHeightRow.module.css";

const MOBILE_BREAKPOINT = 600;
const MOBILE_SIZE = 220;
const DEFAULT_SIZE = 280;
// The photo can never take more than this share of the row's width, so it
// can't squeeze the text column into wrapping taller and growing further.
const MAX_PHOTO_SHARE = 0.42;
const REVEAL_OPTIONS = { threshold: 0.2 };

export default function MatchHeightRow({
  photo: PhotoComponent,
  photoProps = {},
  photoPosition = "right",
  header = null,
  children,
}) {
  const rowRef = useRef(null);
  const textRef = useRef(null);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [photoRef, revealed] = useRevealOnScroll(REVEAL_OPTIONS);

  useEffect(() => {
    const rowEl = rowRef.current;
    const textEl = textRef.current;
    if (!rowEl || !textEl) return undefined;

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const update = () => {
      if (mql.matches) {
        setSize(MOBILE_SIZE);
        return;
      }
      const maxSize = rowEl.offsetWidth * MAX_PHOTO_SHARE;
      setSize(Math.min(textEl.offsetHeight, maxSize));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(rowEl);
    observer.observe(textEl);
    mql.addEventListener("change", update);

    return () => {
      observer.disconnect();
      mql.removeEventListener("change", update);
    };
  }, []);

  const photoEl = (
    <div
      ref={photoRef}
      className={[
        styles.photoReveal,
        photoPosition === "left" ? styles.fromLeft : styles.fromRight,
        revealed ? styles.revealed : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <PhotoComponent {...photoProps} size={size} />
    </div>
  );
  // The header (if any) sits above the sliding content and stays static
  const textEl = (
    <div ref={textRef} className={styles.text}>
      {header}
      <div
        className={[
          styles.textSlide,
          styles.textReveal,
          photoPosition === "left" ? styles.fromLeft : styles.fromRight,
          revealed ? styles.revealed : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
    </div>
  );

  return (
    <div ref={rowRef} className={styles.row}>
      {photoPosition === "left" && photoEl}
      {textEl}
      {photoPosition === "right" && photoEl}
    </div>
  );
}
