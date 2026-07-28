"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import NavLinks from "./NavLinks";
import Pop from "./Pop";
import Reveal from "./Reveal";
import ShinyText from "./ShinyText";
import Sparkles from "./Sparkles";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navbar.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "My Journey", href: "/my-journey" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "My Interests", href: "/my-interests" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const menuId = useId();

  // Only while the panel is open: Escape and a press outside the bar dismiss
  // it. Bound to the document rather than the panel so a press anywhere on the
  // page counts, and torn down when closed so the listeners aren't standing.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e) => {
      if (!navRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation" ref={navRef}>
        <span className={styles.brand}>
          <Pop>
            <Image
              className={styles.logo}
              src="/logo.png"
              alt=""
              width={28}
              height={28}
              priority
            />
          </Pop>
          <Reveal className={styles.brandName}>
            <Sparkles>
              <ShinyText>Jérôme Lin</ShinyText>
            </Sparkles>
          </Reveal>
        </span>
        <NavLinks
          links={links}
          id={menuId}
          open={open}
          onNavigate={() => setOpen(false)}
        />
        <div className={styles.actions}>
          <ThemeToggle />
          <button
            type="button"
            className={
              open ? `${styles.burger} ${styles.burgerOpen}` : styles.burger
            }
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className={styles.burgerBox} aria-hidden="true">
              <span className={styles.burgerLine} />
              <span className={styles.burgerLine} />
              <span className={styles.burgerLine} />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
