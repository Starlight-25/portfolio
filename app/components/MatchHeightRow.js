"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MatchHeightRow.module.css";

const MOBILE_BREAKPOINT = 600;
const MOBILE_SIZE = 220;
const DEFAULT_SIZE = 280;
const MAX_SIZE = 340;

export default function MatchHeightRow({
  photo: PhotoComponent,
  photoProps = {},
  photoPosition = "right",
  children,
}) {
  const textRef = useRef(null);
  const [size, setSize] = useState(DEFAULT_SIZE);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return undefined;

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const update = () =>
      setSize(mql.matches ? MOBILE_SIZE : Math.min(el.offsetHeight, MAX_SIZE));

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    mql.addEventListener("change", update);

    return () => {
      observer.disconnect();
      mql.removeEventListener("change", update);
    };
  }, []);

  const photoEl = <PhotoComponent {...photoProps} size={size} />;
  const textEl = (
    <div ref={textRef} className={styles.text}>
      {children}
    </div>
  );

  return (
    <div className={styles.row}>
      {photoPosition === "left" && photoEl}
      {textEl}
      {photoPosition === "right" && photoEl}
    </div>
  );
}
