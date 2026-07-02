import Divider from "../components/Divider";
import MatchHeightRow from "../components/MatchHeightRow";
import ShinyText from "../components/ShinyText";
import Slideshow from "../components/Slideshow";
import Sparkles from "../components/Sparkles";
import styles from "../page.module.css";
import entryStyles from "./page.module.css";

const lyceePhotos = [
  { src: "/journey/lycee/lycee.jpg", alt: "Lycée Sainte-Thérèse" },
  { src: "/journey/lycee/arrivee-lycee.jpg", alt: "Arrival at Institution Sainte-Thérèse" },
  { src: "/journey/lycee/prom-group.jpg", alt: "Graduation prom with friends" },
  { src: "/journey/lycee/prom-duo.jpg", alt: "Graduation prom" },
  { src: "/journey/lycee/yearbook.jpg", alt: "Lycée Sainte-Thérèse yearbook" },
];

const epitaPhotos = [
  { src: "/journey/epita/epita.jpg", alt: "EPITA neon sign" },
  { src: "/journey/epita/epita-campus.jpg", alt: "EPITA campus" },
  { src: "/journey/epita/epita-group.jpg", alt: "EPITA classmates" },
  { src: "/journey/epita/epita-fireworks.jpg", alt: "EPITA campus fireworks" },
];

const saipemPhotos = [
  { src: "/journey/saipem/saipem.jpg", alt: "Saipem" },
  { src: "/journey/saipem/saipem-office.jpg", alt: "Landscape office building" },
  { src: "/journey/saipem/saipem-desk.jpg", alt: "Saipem desk" },
  { src: "/journey/saipem/drilling-machine.png", alt: "Drilling machine digital twin" },
  { src: "/journey/saipem/saipem-team.jpg", alt: "Saipem team lunch" },
  { src: "/journey/saipem/saipem-la-defense.jpg", alt: "La Défense" },
];

const tommyPhotos = [
  { src: "/journey/tommy/tommy-facade.jpg", alt: "Tommy Hilfiger Capucines storefront" },
  { src: "/journey/tommy/tommy-store.jpg", alt: "Tommy Hilfiger store interior" },
  { src: "/journey/tommy/tommy-accessories.jpg", alt: "Tommy Hilfiger accessories display" },
  { src: "/journey/tommy/tommy-team.jpg", alt: "Tommy Hilfiger team" },
];

export default function MyJourney() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={entryStyles.header}>
          <h1 className={styles.title}>
            <Sparkles>
              <ShinyText>My Journey</ShinyText>
            </Sparkles>
          </h1>
          <p className={styles.subtitle}>
            A path shaped by my studies, internships, and professional
            experiences, where each step has helped me grow and define my
            goals.
          </p>
        </div>

        <Divider className={entryStyles.headerDivider} />

        <MatchHeightRow photo={Slideshow} photoProps={{ images: lyceePhotos }}>
          <p className={entryStyles.period}>
            Institution Sainte-Thérèse, Rambouillet - 2019–2024
          </p>
          <p className={styles.paragraph}>
            During high school in my penultimate year, I specialized in
            Mathematics, Physics, and Modern Languages (LLCE). I graduated
            with honors (&quot;Très Bien&quot;) in the Baccalauréat, with
            Mathematics and Physics. In addition, I took Ancient Greek and
            Advanced Mathematics courses. In my final year (terminale), I
            also took part in an extracurricular project, working with a
            group of students to create a yearbook in English.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Slideshow}
          photoProps={{ images: epitaPhotos }}
          photoPosition="left"
        >
          <p className={entryStyles.period}>EPITA - 2024-2026</p>
          <p className={styles.paragraph}>
            I am currently a second-year preparatory student at EPITA, a
            leading French school in computer science and IT, where I am
            building strong foundations in programming, algorithms, and
            software engineering. As part of my studies, I also work on
            various projects, applying my skills to practical challenges and
            gaining hands-on experience.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow photo={Slideshow} photoProps={{ images: saipemPhotos }}>
          <p className={entryStyles.period}>Internship in Saipem SA - June-July 2025</p>
          <p className={styles.paragraph}>
            Saipem S.A. is a company specialized in engineering,
            construction, and services for the energy, oil, gas, and
            infrastructure sectors, often handling complex projects in
            challenging environments such as deep offshore or desert areas.
            During a two-month internship, I developed a digital twin of a
            drilling machine, gaining hands-on experience in industrial
            modeling and simulation.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Slideshow}
          photoProps={{ images: tommyPhotos }}
          photoPosition="left"
        >
          <p className={entryStyles.period}>
            Retail Internship at Tommy Hilfiger, Paris (Capucines) - December
            2025 – February 2026
          </p>
          <p className={styles.paragraph}>
            Tommy Hilfiger&apos;s Capucines store in Paris is the
            brand&apos;s largest boutique in Europe. During this retail
            internship, I developed strong sales techniques while assisting
            customers, and took part in restocking, tidying, and
            merchandising to keep the store&apos;s presentation impeccable.
            This experience sharpened my sense of aesthetics and attention to
            detail. I was proud to receive a positive{" "}
            <a
              href="https://maps.app.goo.gl/Sw3AawtADyxVrngD9"
              target="_blank"
              rel="noopener noreferrer"
              className={entryStyles.link}
            >
              Google review from a customer
            </a>{" "}
            as early as my second week.
          </p>
        </MatchHeightRow>
      </main>
    </div>
  );
}
