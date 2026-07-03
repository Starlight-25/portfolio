import Divider from "../components/Divider";
import MatchHeightRow from "../components/MatchHeightRow";
import Photo from "../components/Photo";
import ShinyText from "../components/ShinyText";
import Sparkles from "../components/Sparkles";
import styles from "../page.module.css";
import pageStyles from "./page.module.css";

export default function Projects() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={pageStyles.header}>
          <h1 className={styles.title}>
            <Sparkles>
              <ShinyText>My Projects</ShinyText>
            </Sparkles>
          </h1>
          <p className={styles.subtitle}>
            A collection of projects where I turn ideas into concrete
            solutions, applying what I learn and pushing my skills further
            with each challenge.
          </p>
        </div>

        <Divider />

        <MatchHeightRow
          photo={Photo}
          photoProps={{ src: "/projects/time-tracker.png", alt: "Time tracker", priority: true }}
        >
          <p className={pageStyles.period}>Time tracker</p>
          <p className={styles.paragraph}>
            A Python application that records the time spent on various
            activities and visualizes the data using different types of
            charts (line, bar, and pie), providing an intuitive analysis of
            time management.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Photo}
          photoProps={{
            src: "/projects/era-of-the-seas.png",
            alt: "An Era of the Seas",
            priority: true,
          }}
          photoPosition="left"
        >
          <p className={pageStyles.period}>An Era of the Seas</p>
          <p className={styles.paragraph}>
            An open-world adventure game developed in Unity. Players explore
            unique islands in single-player or multiplayer mode, trading,
            battling, and uncovering secrets across the open seas, with a
            focus on immersive exploration and strategic progression.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Photo}
          photoProps={{ src: "/projects/kirbypop.png", alt: "KirbyPop AR/VR", priority: true }}
        >
          <p className={pageStyles.period}>KirbyPop AR/VR</p>
          <p className={styles.paragraph}>
            An AR/VR mobile game developed in Unity for Android, where
            players tap on Kirbys appearing around them. The game blends
            fast-paced, touch-based gameplay with spatial awareness,
            highlighting my skills in creating intuitive AR/VR interactions
            for mobile platforms.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Photo}
          photoProps={{
            src: "/projects/drilling-machine-digital-twin.png",
            alt: "Drilling Machine Digital Twin",
            priority: true,
          }}
          photoPosition="left"
        >
          <p className={pageStyles.period}>Drilling Machine Digital Twin</p>
          <p className={styles.paragraph}>
            A Unity-based digital twin of a drilling machine, developed
            during my internship at Saipem SA. It simulates key functions and
            displays real-time sensor data, allowing interactive monitoring
            and immersive training.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Photo}
          photoProps={{
            src: "/projects/elysian-realm-guide.png",
            alt: "Elysian Realm Guide",
            priority: true,
          }}
        >
          <p className={pageStyles.period}>Elysian Realm Guide</p>
          <p className={styles.paragraph}>
            A React website with CSS that displays the Elysian Realm builds
            from the game Honkai Impact 3rd, allowing users to explore and
            visualize different character builds interactively.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Photo}
          photoProps={{
            src: "/projects/ocr-word-searcher.png",
            alt: "OCR – Word Searcher",
            priority: true,
          }}
          photoPosition="left"
        >
          <p className={pageStyles.period}>OCR – Word Searcher</p>
          <p className={styles.paragraph}>
            An image-based project that uses Optical Character Recognition
            (OCR) to analyze and solve crossword puzzles from photos. The
            system detects the grid, recognizes letters, and suggests
            possible word solutions using a custom algorithm.
          </p>
        </MatchHeightRow>

        <Divider />

        <MatchHeightRow
          photo={Photo}
          photoProps={{ src: "/projects/task-list.png", alt: "Task List", priority: true }}
        >
          <p className={pageStyles.period}>Task List</p>
          <p className={styles.paragraph}>
            A collaborative task management application developed in Rust
            with the Iced GUI library, built as a team project at EPITA. It
            supports task creation, sorting, categorization, recurring
            tasks, and a calendar view, with local JSON persistence and
            import/export features.
          </p>
        </MatchHeightRow>
      </main>
    </div>
  );
}
