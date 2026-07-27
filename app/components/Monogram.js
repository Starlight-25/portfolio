"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Monogram.module.css";

// Spacing between two stars of the same lattice, and the star's drawn size.
// The gutter left between neighbours is PERIOD - SIZE, i.e. half a star.
const PERIOD = 210;
const SIZE = 140;
const HALF = PERIOD / 2;

/**
 * The star monogram behind the whole site, one element per star rather than a
 * repeated background tile, so each is independently addressable.
 *
 * Two lattices are laid down: one on the grid, one offset by half a period in
 * both axes. That interleave is what closes the space between four stars into
 * the round motif — a single lattice reads as loose confetti.
 *
 * The host is sized by its parent (<body>), so the field grows with the
 * document and scrolls with it.
 */
export default function Monogram() {
  const hostRef = useRef(null);
  // Which lattice the last render was built for, in whole periods. Reflows
  // that don't cross a period boundary can't change the star list, so they
  // must not cost a re-render — this is what keeps scrolling cheap.
  const latticeRef = useRef("");
  const [size, setSize] = useState(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const lattice = `${Math.ceil(width / PERIOD)}x${Math.ceil(height / PERIOD)}`;
      if (lattice === latticeRef.current) return;
      latticeRef.current = lattice;
      setSize({ w: width, h: height });
    });
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  const stars = [];
  if (size) {
    // Run half a star past each edge so the ones straddling the boundary still
    // show their inner half, and no further — anything beyond is clipped away
    // by the host and would just be dead nodes.
    const maxX = size.w + SIZE / 2;
    const maxY = size.h + SIZE / 2;
    for (const offset of [0, HALF]) {
      for (let y = offset; y <= maxY; y += PERIOD) {
        for (let x = offset; x <= maxX; x += PERIOD) {
          stars.push([x, y]);
        }
      }
    }
  }

  return (
    <div ref={hostRef} className={styles.host} aria-hidden="true">
      {stars.map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className={styles.star}
          style={{ left: `${x}px`, top: `${y}px`, width: SIZE, height: SIZE }}
        />
      ))}
    </div>
  );
}
