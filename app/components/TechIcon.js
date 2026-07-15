import techIcons from "./techIcons";
import techIcons128 from "./techIcons128";

export default function TechIcon({ slug }) {
  if (techIcons[slug]) {
    return (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={techIcons[slug]} />
      </svg>
    );
  }

  if (techIcons128[slug]) {
    return (
      <svg
        viewBox="0 0 128 128"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path fillRule="evenodd" clipRule="evenodd" d={techIcons128[slug]} />
      </svg>
    );
  }

  return null;
}
