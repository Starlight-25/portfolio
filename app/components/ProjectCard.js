import Image from "next/image";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ image, alt, title, href, priority = false, children }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          priority={priority}
          className={styles.image}
        />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{children}</p>
      {href && (
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles.button}>
          See more
        </a>
      )}
    </article>
  );
}
