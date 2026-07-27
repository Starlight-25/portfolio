"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Monogram.module.css";

// Spacing between two stars of the same lattice, and the star's drawn size.
// The gutter left between neighbours is PERIOD - SIZE, i.e. half a star.
const PERIOD = 210;
const SIZE = 140;
const HALF = PERIOD / 2;
const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";
// Depth lean toward the cursor: flat underneath it (a star the cursor sits on
// already faces the viewer), growing with distance along an arctangent that
// never quite reaches MAX_TILT. No hard cap on purpose: a cap freezes every
// star beyond it at the same angle and the field goes static — with atan,
// every mouse move changes every star's distance, so the whole field keeps
// breathing. RANGE is the distance where the lean reaches half of MAX_TILT.
// Pitched high: the visible stars live in the side gutters, hundreds of px
// from wherever the cursor usually is, and an outline-only star needs a
// strong foreshortening before the lean reads at all at that distance.
const MAX_TILT = 70;
const RANGE = 240;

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
 *
 * Each star also leans in depth to face the cursor, the way a tile angles
 * toward whoever looks at it: a rotate3d about the in-plane axis
 * perpendicular to the star→cursor direction, under a per-star perspective.
 * In-plane orientation and position never change — the star only tips its
 * face. Targets are written as CSS variables and the easing lives in CSS,
 * so JS spends nothing on tweening.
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

  // Face-the-cursor effect. Re-runs whenever the lattice is rebuilt so the
  // element list stays in step with what React just committed.
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !size) return undefined;
    // any-hover/any-pointer, not hover/pointer: the plain forms describe the
    // PRIMARY input, which touchscreen laptops report as coarse touch even
    // with a mouse attached — that would wrongly kill the effect there. The
    // any- forms ask "is a fine hovering device present at all", which is the
    // actual question. Touch-only devices still bail: no cursor to face.
    const fine = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reduce = window.matchMedia(REDUCE_MOTION);
    if (!fine.matches) return undefined;

    // Seed from the element rather than resting values: React keys stars by
    // position, so a lattice rebuild reuses most spans and their variables
    // survive — a fresh 0 would make the change detection skip a needed write.
    const stars = Array.from(host.children, (el) => ({
      el,
      x: parseFloat(el.style.left),
      y: parseFloat(el.style.top),
      tilt: parseFloat(el.style.getPropertyValue("--tilt")) || 0,
      ax: parseFloat(el.style.getPropertyValue("--ax")) || 1,
      ay: parseFloat(el.style.getPropertyValue("--ay")) || 0,
    }));

    let raf = 0;
    let mouseX = 0;
    let mouseY = 0;
    let pointerIn = false;

    const apply = () => {
      raf = 0;
      const still = reduce.matches;
      const scrollY = window.scrollY;
      const viewH = window.innerHeight;
      // Star coordinates are document-space; the cursor arrives viewport-space
      const mx = mouseX + window.scrollX;
      const my = mouseY + scrollY;
      for (const s of stars) {
        const viewY = s.y - scrollY;
        // Off-screen stars keep their last lean — they're clipped anyway
        if (viewY < -PERIOD || viewY > viewH + PERIOD) continue;
        const dx = mx - s.x;
        const dy = my - s.y;
        const dist = Math.hypot(dx, dy);
        let tilt = 0;
        let ax = s.ax;
        let ay = s.ay;
        if (pointerIn && !still && dist > 1) {
          tilt = MAX_TILT * ((2 / Math.PI) * Math.atan(dist / RANGE));
          // The in-plane axis perpendicular to star→cursor: rotating about it
          // tips the face toward the cursor. Keeping the last axis when the
          // lean relaxes to 0 lets the star lie back down along the same line
          // instead of twisting flat through an unrelated plane.
          ax = -dy / dist;
          ay = dx / dist;
        }
        if (
          Math.abs(tilt - s.tilt) < 0.2 &&
          Math.abs(ax - s.ax) + Math.abs(ay - s.ay) < 0.02
        ) {
          continue;
        }
        s.tilt = tilt;
        s.ax = ax;
        s.ay = ay;
        s.el.style.setProperty("--tilt", `${tilt.toFixed(1)}deg`);
        s.el.style.setProperty("--ax", ax.toFixed(3));
        s.el.style.setProperty("--ay", ay.toFixed(3));
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerIn = true;
      schedule();
    };
    // Ease every star back to rest when the cursor leaves the window
    const onLeave = () => {
      pointerIn = false;
      schedule();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    // Scrolling moves the stars under a stationary cursor, so re-aim then too
    window.addEventListener("scroll", schedule, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    reduce.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      reduce.removeEventListener("change", schedule);
    };
  }, [size]);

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
