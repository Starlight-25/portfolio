import styles from "./ShinyText.module.css";

export default function ShinyText({ children, as: Tag = "span" }) {
  return <Tag className={styles.shiny}>{children}</Tag>;
}
