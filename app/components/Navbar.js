import Image from "next/image";
import ShinyText from "./ShinyText";
import Sparkles from "./Sparkles";
import styles from "./Navbar.module.css";

const links = [
  { label: "Home" },
  { label: "My Journey" },
  { label: "Projects" },
  { label: "My Interests" },
  { label: "Contact" },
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
          {links.map((link) => (
            <li key={link.label}>
              {/* Links are not wired up yet */}
              <span className={styles.link}>{link.label}</span>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
