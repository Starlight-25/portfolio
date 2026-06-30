import Image from "next/image";
import Photo from "./components/Photo";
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
          <h1 className={styles.title}>Hi, I&apos;m Jérôme Lin</h1>
          <p className={styles.subtitle}>
            Student in Computer Science Engineering at EPITA
          </p>
          <Photo src="/profile.jpg" alt="Jérôme Lin" priority />
        </section>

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

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>My Interests</h2>
          <p className={styles.sectionText}>
            Beyond my studies and professional experiences, I&apos;m passionate
            about exploring new ideas and staying curious about the world around
            me. My interests in music, video editing and even fashion inspire me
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
              alt="Video editing"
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
