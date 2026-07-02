"use client";

import Image from "next/image";
import styles from "./Photo.module.css";

export default function Photo({
  src,
  alt,
  size = 280,
  priority = false,
  className = "",
}) {
  return (
    <Image
      className={`${styles.photo} ${className}`.trim()}
      src={src}
      alt={alt}
      width={size}
      height={size}
      priority={priority}
      style={{ width: size, height: size }}
    />
  );
}
