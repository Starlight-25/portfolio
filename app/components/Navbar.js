import Image from "next/image";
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
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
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
        <NavLinks links={links} />
        <div className={styles.actions}>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
