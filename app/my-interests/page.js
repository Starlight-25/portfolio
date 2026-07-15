import Divider from "../components/Divider";
import MatchHeightRow from "../components/MatchHeightRow";
import ShinyText from "../components/ShinyText";
import Slideshow from "../components/Slideshow";
import Sparkles from "../components/Sparkles";
import styles from "../page.module.css";
import entryStyles from "./page.module.css";

const musicPhotos = [
  { src: "/interests/music/music.jpg", alt: "Orchestra concert" },
  {
    src: "/interests/music/conservatoire-gabriel-faure.jpg",
    alt: "Conservatoire Gabriel Fauré",
  },
];

const photoEditingPhotos = [
  { src: "/interests/photo/2025-11-14 00.19.58.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-14 00.21.06.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-14 00.25.31.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-21 23.02.36.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-21 23.02.51.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-21 23.03.02.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-21 23.03.08.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-25 22.31.14.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-11-25 22.33.37.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-12-18 13.43.12.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2025-12-18 13.44.00.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-01-07 23.35.43.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-02-03 21.34.55.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-02-25 20.36.29.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-02-28 05.42.00.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-03-04 16.33.14.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-03-11 13.44.35.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-03-13 07.01.54.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-05-28 12.12.54.jpg", alt: "Photo editing" },
  { src: "/interests/photo/2026-07-10 02.40.55.jpg", alt: "Photo editing" },
];

export default function MyInterests() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={entryStyles.header}>
          <h1 className={styles.title}>
            <Sparkles>
              <ShinyText>My Interests</ShinyText>
            </Sparkles>
          </h1>
          <p className={styles.subtitle}>
            A glimpse into what sparks my creativity and keeps me motivated
            both inside and outside of work.
          </p>
        </div>

        <Divider className={entryStyles.headerDivider} />

        <MatchHeightRow photo={Slideshow} photoProps={{ images: musicPhotos }}>
          <p className={entryStyles.period}>Music</p>
          <p className={styles.paragraph}>
            Music has always been an important part of my life. I studied at
            the Gabriel Fauré Conservatory in Rambouillet, where I learned
            violin and musical training. During my years there, I earned my
            Second Cycle Diploma in Music Theory with honors and took part in
            the symphonic orchestra, which allowed me to develop both my
            technical skills and my sense of teamwork through collective
            performance.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Slideshow}
          photoProps={{ images: photoEditingPhotos }}
          photoPosition="left"
        >
          <p className={entryStyles.period}>Photo Editing</p>
          <p className={styles.paragraph}>
            I see photo editing as a creative way to tell stories and capture
            emotions. Most of my artistic projects are inspired by the
            photos I take during my travels and various activities, where I
            aim to capture the essence of a place, an event, or a moment.
            Through this post-production work, I have developed a strong
            sense of composition, light, and visual storytelling. I love
            experimenting with color grading, contrast, and atmosphere to
            give each shot a unique and powerful identity.
          </p>
        </MatchHeightRow>
      </main>
    </div>
  );
}
