"use client";

import Image from "next/image";
import useRevealOnScroll from "./useRevealOnScroll";
import styles from "./ProjectCard.module.css";

const REVEAL_OPTIONS = { threshold: 0.15 };

// Anchor the hover ripple where the cursor enters (and leaves) the button
const setRippleOrigin = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ripple-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--ripple-y", `${e.clientY - rect.top}px`);
};

export default function ProjectCard({ image, alt, title, href, priority = false, children }) {
  const [ref, revealed, from] = useRevealOnScroll(REVEAL_OPTIONS);
  return (
    <article
      ref={ref}
      data-particle-window={revealed ? "open" : "closed"}
      className={[
        styles.card,
        styles.cardReveal,
        from === "above" ? styles.fromAbove : styles.fromBelow,
        revealed ? styles.revealed : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          priority={priority}
          className={styles.image}
        />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{children}</p>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
          onMouseEnter={setRippleOrigin}
          onMouseLeave={setRippleOrigin}
        >
          <span className={styles.buttonLabel}>See more</span>
        </a>
      )}
    </article>
  );
}
