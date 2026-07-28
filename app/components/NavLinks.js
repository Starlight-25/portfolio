"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import SlidingPill from "./SlidingPill";
import styles from "./Navbar.module.css";

export default function NavLinks({ links, id, open = false, onNavigate }) {
  const pathname = usePathname();
  const listRef = useRef(null);
  const glassRef = useRef(null);
  const neonRef = useRef(null);
  const activeRef = useRef(null);

  useEffect(() => {
    const neon = neonRef.current;
    if (!neon) return;
    if (activeRef.current) neon.moveTo(activeRef.current);
    else neon.hide();
  }, [pathname]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(() => {
      if (activeRef.current) {
        neonRef.current?.moveTo(activeRef.current, { instant: true });
      }
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <ul
      id={id}
      className={
        open ? `${styles.links} ${styles.linksOpen}` : styles.links
      }
      ref={listRef}
      onMouseLeave={() => glassRef.current?.hide()}
    >
      <SlidingPill ref={glassRef} className={styles.glass} />
      <SlidingPill ref={neonRef} className={styles.neon} appearScale={0} />
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <li key={link.label} className={styles.navItem}>
            <Link
              href={link.href}
              ref={isActive ? activeRef : null}
              className={styles.link}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              onMouseEnter={(e) => glassRef.current?.moveTo(e.currentTarget)}
              onFocus={(e) => glassRef.current?.moveTo(e.currentTarget)}
              onBlur={(e) => {
                if (!listRef.current?.contains(e.relatedTarget)) {
                  glassRef.current?.hide();
                }
              }}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
