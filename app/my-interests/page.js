import Divider from "../components/Divider";
import MatchHeightRow from "../components/MatchHeightRow";
import Reveal from "../components/Reveal";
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

const fashionPhotos = [
  { src: "/interests/fashion/2025-06-14 12.00.41.jpg", alt: "LVMH Dreamscape" },
  { src: "/interests/fashion/2025-06-14 14.53.36.jpg", alt: "LVMH heritage wall" },
  { src: "/interests/fashion/2025-11-14 00.23.56.jpg", alt: "Galeries Lafayette" },
  { src: "/interests/fashion/2025-11-21 23.02.55.jpg", alt: "Louis Vuitton storefront" },
  { src: "/interests/fashion/2025-11-25 22.33.45.jpg", alt: "Louis Vuitton Champs-Élysées" },
  { src: "/interests/fashion/2025-11-25 22.33.48.jpg", alt: "Christian Dior storefront" },
  { src: "/interests/fashion/2026-06-27 20.56.51.jpg", alt: "Galeries Lafayette interior" },
  { src: "/interests/fashion/2026-07-01 19.16.14.jpg", alt: "Louis Vuitton department store" },
  { src: "/interests/fashion/2026-07-14 23.21.41.jpg", alt: "Chanel products" },
  { src: "/interests/fashion/2026-05-29 19.29.03.jpg", alt: "Galeries Lafayette Dior installation" },
  { src: "/interests/fashion/2026-06-02 18.49.23.jpg", alt: "Calvin Klein Champs-Élysées" },
  { src: "/interests/fashion/2026-07-01 19.19.37.jpg", alt: "Tommy Hilfiger Champs-Élysées" },
  { src: "/interests/fashion/fashion.jpg", alt: "LVMH Dreamscape exhibition" },
];

const ambassadorPhotos = [
  { src: "/interests/ambassador/2025-11-21 11.07.19.jpg", alt: "EPITA ambassador event" },
  { src: "/interests/ambassador/2025-11-21 11.08.28.jpg", alt: "EPITA forum booth" },
  { src: "/interests/ambassador/2025-12-15 17.28.53.jpg", alt: "EPITA outreach booth setup" },
  { src: "/interests/ambassador/2025-12-18 13.43.20.jpg", alt: "Wearing the EPITA ambassador polo" },
  { src: "/interests/ambassador/2025-12-18 13.43.50.jpg", alt: "EPITA presentation setup at a school" },
  { src: "/interests/ambassador/2025-12-18 13.44.00.jpg", alt: "EPITA outreach event" },
];

export default function MyInterests() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={entryStyles.header}>
          <Reveal as="h1" duration={0.9} className={styles.title}>
            <Sparkles>
              <ShinyText>My Interests</ShinyText>
            </Sparkles>
          </Reveal>
          <Reveal as="p" duration={0.9} delay={0.3} className={styles.subtitle}>
            A glimpse into what sparks my creativity and keeps me motivated
            both inside and outside of work.
          </Reveal>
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

        <Divider />

        <MatchHeightRow photo={Slideshow} photoProps={{ images: fashionPhotos }}>
          <p className={entryStyles.period}>Luxury and Fashion</p>
          <p className={styles.paragraph}>
            I&apos;ve always been fascinated by the world of luxury and
            fashion, not only for its elegance and creativity but also for
            its rich cultural history. I enjoy learning about the evolution
            of iconic brands and how they blend tradition with innovation.
            Companies like LVMH, Chanel, and Hermès, which represent the
            pinnacle of craftsmanship and heritage, perfectly illustrate how
            timeless style, independent vision, and modern innovation can
            coexist to shape global culture.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Slideshow}
          photoProps={{ images: ambassadorPhotos }}
          photoPosition="left"
        >
          <p className={entryStyles.period}>
            School Ambassador &amp; Communication
          </p>
          <p className={styles.paragraph}>
            I am highly involved in my school&apos;s commercial communication
            and outreach activities at EPITA. I regularly represent my school
            at numerous public events, including open days (JPO) and high
            school forums, where I introduce prospective students to our
            programs and values. This experience has allowed me to sharpen my
            public speaking and interpersonal skills, finding great
            fulfillment in sharing my passion for technology and guiding the
            next generation of students in their academic choices.
          </p>
        </MatchHeightRow>
      </main>
    </div>
  );
}
