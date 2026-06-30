import Image from "next/image";
import styles from "./Photo.module.css";

export default function Photo({ src, alt, size = 280, priority = false }) {
  return (
    <Image
      className={styles.photo}
      src={src}
      alt={alt}
      width={size}
      height={size}
      priority={priority}
    />
  );
}
