import Image from "next/image";
import Link from "next/link";
import ShinyText from "./ShinyText";
import Sparkles from "./Sparkles";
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
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <span className={styles.brand}>
          <Image
            className={styles.logo}
            src="/logo.png"
            alt=""
            width={28}
            height={28}
          />
          <Sparkles>
            <ShinyText>Jérôme Lin</ShinyText>
          </Sparkles>
        </span>
        <ul className={styles.links}>
          {links.map((link) =>
            link.href ? (
              <li key={link.label}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ) : (
              <li key={link.label}>
                {/* Not wired up yet */}
                <span className={styles.link}>{link.label}</span>
              </li>
            )
          )}
        </ul>
      </nav>
    </header>
  );
}
