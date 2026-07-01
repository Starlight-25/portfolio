"use client";

import { useState } from "react";
import styles from "./Sparkles.module.css";

const CORNERS = ["top-left", "top-right", "bottom-left", "bottom-right"];

const defaultStars = [
  { top: "-4px", left: "-10px", size: 20, delay: "0s", duration: "2.6s" },
  { top: "-2px", right: "-12px", size: 14, delay: "0.7s", duration: "2.2s" },
  { bottom: "-4px", left: "22%", size: 12, delay: "1.2s", duration: "2.8s" },
  { bottom: "-2px", right: "18%", size: 16, delay: "1.8s", duration: "2.4s" },
];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function randomStar(corner) {
  const size = randomBetween(10, 22);
  // Distance above/below the text.
  const edge = `${randomBetween(-26, 10).toFixed(0)}px`;
  // Position along the text width, so stars spread across the whole edge
  // instead of clustering near the corner.
  const spread = `${randomBetween(0, 60).toFixed(0)}%`;

  switch (corner) {
    case "top-left":
      return { top: edge, left: spread, size };
    case "top-right":
      return { top: edge, right: spread, size };
    case "bottom-left":
      return { bottom: edge, left: spread, size };
    default:
      return { bottom: edge, right: spread, size };
  }
}

function Star({ id, top, left, right, bottom, size, delay, duration, onCycle }) {
  return (
    <svg
      className={styles.star}
      style={{
        top,
        left,
        right,
        bottom,
        width: size,
        height: size,
        animationDelay: delay,
        animationDuration: duration,
      }}
      onAnimationIteration={onCycle}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff8dc" />
          <stop offset="45%" stopColor="#ffd700" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <path
        d="M12 0C12 6 14 10 24 12C14 14 12 18 12 24C12 18 10 14 0 12C10 10 12 6 12 0Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}

export default function Sparkles({ children }) {
  const [stars, setStars] = useState(defaultStars);

  return (
    <span className={styles.wrapper}>
      {children}
      {stars.map((star, index) => (
        <Star
          key={index}
          id={`sparkle-${index}`}
          {...star}
          onCycle={() =>
            setStars((prev) =>
              prev.map((s, i) =>
                i === index ? { ...s, ...randomStar(CORNERS[index]) } : s
              )
            )
          }
        />
      ))}
    </span>
  );
}
