import TechIcon from "./TechIcon";
import styles from "./SkillChip.module.css";

export default function SkillChip({ icon, children }) {
  return (
    <span className={styles.chip}>
      {icon && <TechIcon slug={icon} />}
      {children}
    </span>
  );
}
