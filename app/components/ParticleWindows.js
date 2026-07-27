"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./ParticleWindows.module.css";

const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";
const DARK_SCHEME = "(prefers-color-scheme: dark)";
// Only reached if the --particle token is missing from the stylesheet
const FALLBACK_COLOR = "#1e40af";
const FIELD_DEPTH = 250;
const PARALLAX = 200;
// Keep the drawing buffer under common mobile GPU renderbuffer limits
const MAX_BUFFER_DIM = 8192;
// Keep following card rects for this long after a window opens or closes,
// so the clip tracks the cards' entrance transition
const CLIP_FOLLOW_MS = 800;

// Rounded-rect subpath for clip-path: path()
const roundedRect = (x, y, w, h, r) => {
  const rr = Math.min(r, w / 2, h / 2);
  return (
    `M${x + rr},${y}` +
    `h${w - 2 * rr}` +
    `a${rr},${rr} 0 0 1 ${rr},${rr}` +
    `v${h - 2 * rr}` +
    `a${rr},${rr} 0 0 1 ${-rr},${rr}` +
    `h${2 * rr - w}` +
    `a${rr},${rr} 0 0 1 ${-rr},${-rr}` +
    `v${2 * rr - h}` +
    `a${rr},${rr} 0 0 1 ${rr},${-rr}` +
    "z"
  );
};

/**
 * One shared Three.js particle field filling its positioned parent, made
 * visible only through the sibling elements marked
 * [data-particle-window="open"]: the canvas is clipped to their rounded
 * rects, so every window looks into the same continuous background. The
 * field drifts slowly and follows the mouse with a parallax; it pauses
 * off-screen and renders a static frame under prefers-reduced-motion.
 *
 * The particle colour tracks the theme through the --particle token unless a
 * `color` prop overrides it.
 */
export default function ParticleWindows({
  color,
  particleCount = 2400,
  particleSize = 5,
  className = "",
}) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const parent = host?.offsetParent;
    if (!host || !parent) return undefined;

    // getBoundingClientRect (not offsetLeft/Top) so the windows stay glued
    // to the cards even mid-entrance, while their transform translates them
    const updateClip = () => {
      const hostRect = host.getBoundingClientRect();
      const path = Array.from(
        parent.querySelectorAll('[data-particle-window="open"]')
      )
        .map((el) => {
          const rect = el.getBoundingClientRect();
          const radius = parseFloat(getComputedStyle(el).borderRadius) || 0;
          return roundedRect(
            rect.left - hostRect.left,
            rect.top - hostRect.top,
            rect.width,
            rect.height,
            radius
          );
        })
        .join(" ");
      // With no open window, hide the canvas entirely
      host.style.clipPath = path ? `path("${path}")` : "inset(100%)";
    };

    const mql = window.matchMedia(REDUCE_MOTION);
    let reduceMotion = mql.matches;

    // Reading the computed token picks up whichever rule won, so the
    // prefers-color-scheme fallback resolves the same as an explicit
    // data-theme without duplicating that precedence here
    const readColor = () =>
      color ||
      getComputedStyle(document.documentElement)
        .getPropertyValue("--particle")
        .trim() ||
      FALLBACK_COLOR;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 1, 5000);
    const material = new THREE.PointsMaterial({
      color: readColor(),
      size: particleSize,
      transparent: true,
      opacity: 1,
      depthWrite: false,
    });
    let points = null;

    const buildField = (w, h) => {
      if (points) {
        points.geometry.dispose();
        scene.remove(points);
      }
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * w * 1.4;
        positions[i * 3 + 1] = (Math.random() - 0.5) * h * 1.4;
        positions[i * 3 + 2] = -Math.random() * FIELD_DEPTH;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      points = new THREE.Points(geometry, material);
      scene.add(points);
    };

    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };

    let raf = 0;
    let running = false;
    let clipFollowUntil = 0;
    // Own accumulated time from rAF timestamps with capped deltas: pauses
    // (off-screen, hidden tab) don't make the drift phase jump on resume
    let t = 0;
    let lastFrame = 0;

    const render = (now = performance.now()) => {
      t += Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      if (performance.now() < clipFollowUntil) updateClip();
      if (points) {
        points.position.x = Math.cos(t * 0.2) * 6;
        points.position.y = Math.sin(t * 0.3) * 6;
        points.rotation.z = Math.sin(t * 0.05) * 0.02;
      }
      camera.position.x += (mouse.x * PARALLAX - camera.position.x) * 0.12;
      camera.position.y += (-mouse.y * PARALLAX - camera.position.y) * 0.12;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };

    let intersecting = false;
    const updateRunning = () => {
      const shouldRun = intersecting && !reduceMotion;
      if (shouldRun && !running) {
        running = true;
        raf = requestAnimationFrame(render);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const onMotionChange = () => {
      reduceMotion = mql.matches;
      updateRunning();
      if (reduceMotion) renderer.render(scene, camera);
    };

    let lastW = 0;
    let lastH = 0;
    let rebuildTimer = 0;
    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h || (w === lastW && h === lastH)) return;
      lastW = w;
      lastH = h;
      // Cap the buffer under GPU limits: single-column grids get very tall
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2, MAX_BUFFER_DIM / Math.max(w, h))
      );
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // Camera distance where 1 world unit = 1 CSS pixel at z = 0; push the
      // far plane past the whole field so tall grids don't clip everything
      camera.position.z = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
      camera.far = camera.position.z + FIELD_DEPTH + 100;
      camera.updateProjectionMatrix();
      updateClip();
      // Rebuild once the resize settles instead of re-randomizing per tick
      clearTimeout(rebuildTimer);
      if (!points) {
        buildField(w, h);
        if (!running) renderer.render(scene, camera);
      } else {
        rebuildTimer = setTimeout(() => {
          buildField(w, h);
          if (!running) renderer.render(scene, camera);
        }, 150);
      }
    };

    // Only animate while the grid is on screen
    const io = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      updateRunning();
    });
    const ro = new ResizeObserver(resize);
    // Re-clip when cards reveal or hide, and follow their entrance slide
    const mo = new MutationObserver(() => {
      updateClip();
      clipFollowUntil = performance.now() + CLIP_FOLLOW_MS;
    });

    // A theme flip only changes the material colour, so repaint in place —
    // rebuilding would re-randomise every particle position mid-fade. Both
    // signals matter: the toggle writes data-theme, the OS drives the media
    // query when no explicit choice has been made.
    const themeMql = window.matchMedia(DARK_SCHEME);
    const onThemeChange = () => {
      material.color.set(readColor());
      if (!running) renderer.render(scene, camera);
    };
    const themeObserver = new MutationObserver(onThemeChange);

    resize();
    io.observe(host);
    ro.observe(parent);
    mo.observe(parent, {
      attributes: true,
      attributeFilter: ["data-particle-window"],
      subtree: true,
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("mousemove", onMouseMove);
    mql.addEventListener("change", onMotionChange);
    themeMql.addEventListener("change", onThemeChange);

    return () => {
      clearTimeout(rebuildTimer);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      mql.removeEventListener("change", onMotionChange);
      themeMql.removeEventListener("change", onThemeChange);
      if (points) {
        points.geometry.dispose();
        scene.remove(points);
      }
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [color, particleCount, particleSize]);

  return (
    <div
      ref={hostRef}
      className={className ? `${styles.host} ${className}` : styles.host}
      aria-hidden="true"
    />
  );
}
