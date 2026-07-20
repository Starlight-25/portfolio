"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./ParticleWindows.module.css";

const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";
const FIELD_DEPTH = 250;
const PARALLAX = 160;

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
 * visible only through the sibling elements marked [data-particle-window]:
 * the canvas is clipped to their rounded rects, so every window looks into
 * the same continuous background. The field drifts slowly and follows the
 * mouse with a parallax; it pauses off-screen and renders a static frame
 * under prefers-reduced-motion.
 */
export default function ParticleWindows({
  color = "#1e40af",
  particleCount = 2400,
  particleSize = 5,
  className = "",
}) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const parent = host?.offsetParent;
    if (!host || !parent) return undefined;

    const updateClip = () => {
      const path = Array.from(
        parent.querySelectorAll("[data-particle-window]")
      )
        .map((el) => {
          const radius = parseFloat(getComputedStyle(el).borderRadius) || 0;
          return roundedRect(
            el.offsetLeft,
            el.offsetTop,
            el.offsetWidth,
            el.offsetHeight,
            radius
          );
        })
        .join(" ");
      host.style.clipPath = path ? `path("${path}")` : "none";
    };

    const reduceMotion = window.matchMedia(REDUCE_MOTION).matches;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 1, 5000);
    const material = new THREE.PointsMaterial({
      color,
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

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // Camera distance where 1 world unit = 1 CSS pixel at z = 0
      camera.position.z = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
      camera.updateProjectionMatrix();
      buildField(w, h);
      updateClip();
      if (reduceMotion) renderer.render(scene, camera);
    };

    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };

    let raf = 0;
    let running = false;
    const clock = new THREE.Clock();
    const render = () => {
      const t = clock.getElapsedTime();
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

    // Only animate while the grid is on screen
    const io = new IntersectionObserver(([entry]) => {
      const shouldRun = entry.isIntersecting && !reduceMotion;
      if (shouldRun && !running) {
        running = true;
        raf = requestAnimationFrame(render);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    const ro = new ResizeObserver(resize);

    resize();
    io.observe(host);
    ro.observe(parent);
    if (!reduceMotion) window.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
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
