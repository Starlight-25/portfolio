import Divider from "./components/Divider";
import MatchHeightRow from "./components/MatchHeightRow";
import Photo from "./components/Photo";
import Reveal from "./components/Reveal";
import ShinyText from "./components/ShinyText";
import Slideshow from "./components/Slideshow";
import Sparkles from "./components/Sparkles";
import styles from "./page.module.css";

const journeyPhotos = [
    {src: "/journey/epita/epita.jpg", alt: "EPITA neon sign"},
    {src: "/journey/epita/epita-campus.jpg", alt: "EPITA campus"},
    {src: "/journey/lycee/lycee.jpg", alt: "Lycée Sainte-Thérèse"},
];

const projectPhotos = [
    {src: "/projects/time-tracker.png", alt: "Time tracker"},
    {src: "/projects/era-of-the-seas.png", alt: "An Era of the Seas"},
    {src: "/projects/drilling-machine-digital-twin.png", alt: "Drilling Machine Digital Twin"},
    {src: "/projects/elysian-realm-guide.png", alt: "Elysian Realm Guide"},
];

const interestPhotos = [
    {src: "/interests/music/music.jpg", alt: "Orchestra concert"},
    {src: "/interests/fashion/2025-06-14 12.00.41.jpg", alt: "LVMH Dreamscape"},
    {src: "/interests/fashion/fashion.jpg", alt: "LVMH Dreamscape exhibition"},
];

export default function Home() {
    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <section>
                    <MatchHeightRow
                        photo={Photo}
                        photoProps={{src: "/hero/profile.jpg", alt: "Jérôme Lin", priority: true}}
                        header={
                            <Reveal as="h1" duration={0.9} className={styles.title}>
                                Hi, I&apos;m{" "}
                                <Sparkles>
                                    <ShinyText>Jérôme Lin</ShinyText>
                                </Sparkles>
                            </Reveal>
                        }
                    >
                        <p className={styles.subtitle}>
                            ING1 Student in Computer Science Engineering at EPITA
                        </p>
                        <p className={styles.paragraph}>
                            My name is Jérôme Lin, and I am a first-year engineering student (ING1, Class of 2029) at
                            EPITA, a French engineering school specializing in computer science, after completing the
                            International Preparatory Cycle (English Section, 2024–2026).
                        </p>
                        <p className={styles.paragraph}>
                            Passionate about programming, technology, and creative
                            projects, I have always been motivated by the idea of using
                            technology to solve problems and bring ideas to life. This
                            portfolio reflects both my academic journey and my personal
                            interests, showcasing projects that demonstrate my technical
                            skills, creativity, and motivation to keep learning.
                        </p>
                    </MatchHeightRow>
                </section>

                <Divider/>

                <section className={styles.section}>
                    <MatchHeightRow
                        photo={Slideshow}
                        photoProps={{images: journeyPhotos, priority: true}}
                        photoPosition="left"
                    >
                        <h2 className={styles.sectionTitle}>My Journey</h2>
                        <p className={styles.sectionText}>
                            My academic background and professional experience have shaped
                            who I am today. Through my studies and several internships, I
                            gained both technical knowledge and practical insight into the
                            professional world. These experiences strengthened my skills,
                            deepened my understanding of computer science, and guided me
                            toward the career path I&apos;m pursuing today.
                        </p>
                    </MatchHeightRow>
                </section>

                <Divider/>

                <section className={styles.section}>
                    <MatchHeightRow
                        photo={Slideshow}
                        photoProps={{images: projectPhotos, priority: true}}
                    >
                        <h2 className={styles.sectionTitle}>Projects</h2>
                        <p className={styles.sectionText}>
                            Throughout my studies and professional experiences, I&apos;ve
                            worked on various projects that allowed me to apply my
                            knowledge, explore new ideas, and develop both creative and
                            technical skills. Each project reflects my growth, curiosity,
                            and passion for computer science.
                        </p>
                    </MatchHeightRow>
                </section>

                <Divider/>

                <section className={styles.section}>
                    <MatchHeightRow
                        photo={Slideshow}
                        photoProps={{images: interestPhotos}}
                        photoPosition="left"
                    >
                        <h2 className={styles.sectionTitle}>My Interests</h2>
                        <p className={styles.sectionText}>
                            Beyond my studies and professional experiences, I&apos;m
                            passionate about exploring new ideas and staying curious about
                            the world around me. My interests in music, photography, and
                            fashion, along with my volunteering to represent EPITA as a
                            school ambassador, inspire me to keep learning, experimenting,
                            and growing both personally and professionally.
                        </p>
                    </MatchHeightRow>
                </section>
            </main>
        </div>
    );
}
