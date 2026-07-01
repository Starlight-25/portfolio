import Image from "next/image";
import Divider from "./components/Divider";
import Photo from "./components/Photo";
import ShinyText from "./components/ShinyText";
import Sparkles from "./components/Sparkles";
import styles from "./page.module.css";

const projects = [
  { title: "Project 1", image: "/project1.png" },
  { title: "An Era of the Seas", image: "/project2.png" },
  { title: "Project 3", image: "/project3.png" },
  { title: "Project 4", image: "/project4.png" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1 className={styles.title}>
              Hi, I&apos;m{" "}
              <Sparkles>
                <ShinyText>Jérôme Lin</ShinyText>
              </Sparkles>
            </h1>
            <p className={styles.subtitle}>
              Student in Computer Science Engineering at EPITA
            </p>
            <p className={styles.paragraph}>
              My name is Jérôme Lin, and I am currently a second-year student
              in the preparatory cycle at EPITA, an engineering school
              specializing in computer science.
            </p>
            <p className={styles.paragraph}>
              Passionate about programming, technology, and creative
              projects, I have always been motivated by the idea of using
              technology to solve problems and bring ideas to life. This
              portfolio reflects both my academic journey and my personal
              interests, showcasing projects that demonstrate my technical
              skills, creativity, and motivation to keep learning.
            </p>
          </div>
          <Photo
            className={styles.heroPhoto}
            src="/profile.jpg"
            alt="Jérôme Lin"
            priority
            fluid
          />
        </section>

        <Divider />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>My Journey</h2>
          <p className={styles.sectionText}>
            My academic background and professional experience have shaped who I
            am today. Through my studies and several internships, I gained both
            technical knowledge and practical insight into the professional
            world. These experiences strengthened my skills, deepened my
            understanding of computer science, and guided me toward the career
            path I&apos;m pursuing today.
          </p>
          <Photo src="/epita.jpg" alt="EPITA neon sign" />
        </section>

        <Divider />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          <p className={styles.sectionText}>
            Throughout my studies and professional experiences, I&apos;ve worked
            on various projects that allowed me to apply my knowledge, explore
            new ideas, and develop both creative and technical skills. Each
            project reflects my growth, curiosity, and passion for computer
            science.
          </p>
          <div className={styles.projects}>
            {projects.map((project) => (
              <Image
                key={project.title}
                className={styles.projectImage}
                src={project.image}
                alt={project.title}
                width={200}
                height={200}
              />
            ))}
          </div>
        </section>

        <Divider />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>My Interests</h2>
          <p className={styles.sectionText}>
            Beyond my studies and professional experiences, I&apos;m passionate
            about exploring new ideas and staying curious about the world around
            me. My interests in music, photography and even fashion inspire me
            to keep learning, experimenting, and growing both personally and
            professionally.
          </p>
          <div className={styles.gallery}>
            <Image
              className={styles.galleryImage}
              src="/music.jpg"
              alt="Orchestra concert"
              width={600}
              height={450}
            />
            <Image
              className={styles.galleryImage}
              src="/video.jpg"
              alt="Photography"
              width={600}
              height={450}
            />
            <Image
              className={styles.galleryImage}
              src="/fashion.jpg"
              alt="LVMH Dreamscape exhibition"
              width={600}
              height={450}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
