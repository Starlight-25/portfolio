import Divider from "../components/Divider";
import MatchHeightRow from "../components/MatchHeightRow";
import Slideshow from "../components/Slideshow";
import styles from "../page.module.css";
import entryStyles from "./page.module.css";

const journeyPhotos = [
  { src: "/journey/arrivee-lycee.jpg", alt: "Arrival at Institution Sainte-Thérèse" },
  { src: "/journey/lycee.jpg", alt: "Lycée Sainte-Thérèse" },
  { src: "/journey/prom-group.jpg", alt: "Graduation prom with friends" },
  { src: "/journey/prom-duo.jpg", alt: "Graduation prom" },
  { src: "/journey/yearbook.jpg", alt: "Lycée Sainte-Thérèse yearbook" },
];

export default function MyJourney() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>My Journey</h1>

        <Divider />

        <MatchHeightRow photo={Slideshow} photoProps={{ images: journeyPhotos }}>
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
      </main>
    </div>
  );
}
