"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Slideshow.module.css";

export default function Slideshow({
  images,
  interval = 5000,
  size = 280,
  className = "",
  priority = false,
}) {
  const [index, setIndex] = useState(0);

  const goNext = () => setIndex((i) => (i + 1) % images.length);

  useEffect(() => {
    const id = setTimeout(goNext, interval);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, images.length, interval]);

  return (
    <div
      className={`${styles.wrapper} ${className}`.trim()}
      style={{ width: size, height: size }}
      onClick={goNext}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goNext();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Show next photo"
    >
      {images.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 600px) 220px, 500px"
          priority={priority && i === 0}
          className={`${styles.slide} ${i === index ? styles.active : ""}`}
        />
      ))}
    </div>
  );
}
