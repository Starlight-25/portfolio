"use client";

import Link from "next/link";
import { useRef } from "react";
import styles from "./Navbar.module.css";

export default function NavLinks({ links }) {
  const listRef = useRef(null);
  const glassRef = useRef(null);
  const visibleRef = useRef(false);

  const moveTo = (el) => {
    const glass = glassRef.current;
    if (!glass) return;
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = el;
    if (!visibleRef.current) {
      // First appearance: jump into place without sliding from a stale spot
      glass.style.transition = "none";
    }
    glass.style.transform = `translate(${offsetLeft}px, ${offsetTop}px)`;
    glass.style.width = `${offsetWidth}px`;
    glass.style.height = `${offsetHeight}px`;
    if (!visibleRef.current) {
      void glass.offsetWidth;
      glass.style.transition = "";
      visibleRef.current = true;
    }
    glass.classList.add(styles.glassVisible);
  };

  const hide = () => {
    glassRef.current?.classList.remove(styles.glassVisible);
    visibleRef.current = false;
  };

  return (
    <ul className={styles.links} ref={listRef} onMouseLeave={hide}>
      <span className={styles.glass} ref={glassRef} aria-hidden="true" />
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className={styles.link}
            onMouseEnter={(e) => moveTo(e.currentTarget)}
            onFocus={(e) => moveTo(e.currentTarget)}
            onBlur={(e) => {
              if (!listRef.current?.contains(e.relatedTarget)) hide();
            }}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
