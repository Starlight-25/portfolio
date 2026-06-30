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
        <span className={styles.brand}>Jérôme Lin</span>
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
