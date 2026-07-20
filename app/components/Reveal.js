import styles from "./Reveal.module.css";

/**
 * Unveils its content left to right with an animated clip-path, like the
 * navbar name. Renders the element given by `as` (default span) so block
 * titles and inline spans both work without an extra wrapper.
 */
export default function Reveal({
  as: Tag = "span",
  duration = 0.7,
  delay = 0,
  className = "",
  children,
}) {
  return (
    <Tag
      className={`${styles.reveal} ${className}`.trim()}
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
