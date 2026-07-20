import Image from "next/image";
import Divider from "../components/Divider";
import Reveal from "../components/Reveal";
import ShinyText from "../components/ShinyText";
import Sparkles from "../components/Sparkles";
import styles from "../page.module.css";
import pageStyles from "./page.module.css";
import ContactForm from "./ContactForm";
import { CONTACT } from "./config";
import socialIcons from "./socialIcons";

function lastSegment(url) {
  return url.replace(/\/+$/, "").split("/").filter(Boolean).pop() || url;
}

const links = [
  {
    name: "email",
    label: "Email",
    sub: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    external: false,
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    sub: lastSegment(CONTACT.linkedin),
    href: CONTACT.linkedin,
    external: true,
  },
  {
    name: "github",
    label: "GitHub",
    sub: lastSegment(CONTACT.github),
    href: CONTACT.github,
    external: true,
  },
  CONTACT.instagram && {
    name: "instagram",
    label: "Instagram",
    sub: `@${lastSegment(CONTACT.instagram)}`,
    href: CONTACT.instagram,
    external: true,
  },
].filter(Boolean);

function Glyph({ name, size = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={socialIcons[name]} />
    </svg>
  );
}

export default function Contact() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={pageStyles.header}>
          <Reveal as="h1" duration={0.9} className={styles.title}>
            <Sparkles>
              <ShinyText>Contact</ShinyText>
            </Sparkles>
          </Reveal>
          <Reveal as="p" duration={0.9} delay={0.3} className={styles.subtitle}>
            Let&apos;s get in touch
          </Reveal>
        </div>

        <Divider />

        <section className={pageStyles.section}>
          <div className={pageStyles.cards}>
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={pageStyles.card}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className={pageStyles.cardIcon}>
                  <Glyph name={link.name} />
                </span>
                <span className={pageStyles.cardText}>
                  <span className={pageStyles.cardLabel}>{link.label}</span>
                  <span className={pageStyles.cardSub}>{link.sub}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <Divider />

        <section className={pageStyles.section}>
          <h2 className={styles.sectionTitle}>Send me a message</h2>
          <ContactForm />
        </section>

        <Divider />

        <section className={pageStyles.section}>
          <h2 className={styles.sectionTitle}>Resume</h2>
          <div className={pageStyles.cvRow}>
            <a
              href={CONTACT.cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className={pageStyles.cvPreview}
              aria-label="Open résumé in a new tab"
            >
              <Image
                src="/cv-preview.png"
                alt="Résumé preview"
                width={1241}
                height={1755}
                className={pageStyles.cvImage}
              />
            </a>
            <div className={pageStyles.cvInfo}>
              <p className={pageStyles.cvLead}>
                A one-page overview of my education, experiences, and technical
                skills. Feel free to take a copy with you.
              </p>
              <div className={pageStyles.cvActions}>
                <a
                  href={CONTACT.cvHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pageStyles.cvButton}
                >
                  <Glyph name="external" size={16} />
                  Open in a new tab
                </a>
                <a
                  href={CONTACT.cvHref}
                  download
                  className={pageStyles.cvButton}
                >
                  <Glyph name="download" size={16} />
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        <footer className={pageStyles.footer}>
          <span className={pageStyles.location}>
            <Glyph name="location" size={18} />
            {CONTACT.location}
          </span>
        </footer>
      </main>
    </div>
  );
}
