import Divider from "../components/Divider";
import ParticleWindows from "../components/ParticleWindows";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import ShinyText from "../components/ShinyText";
import Sparkles from "../components/Sparkles";
import styles from "../page.module.css";
import pageStyles from "./page.module.css";

const projects = [
    {
        title: "Time tracker",
        image: "/projects/time-tracker.png",
        href: "https://github.com/Starlight-25/TimeTracker",
        description:
            "A Python application that records the time spent on various activities and visualizes the data using different types of charts (line, bar, and pie), providing an intuitive analysis of time management.",
    },
    {
        title: "An Era of the Seas",
        image: "/projects/era-of-the-seas.png",
        href: "https://github.com/Starlight-25/An-Era-of-the-Seas",
        description:
            "An open-world adventure game developed in Unity. Players explore unique islands in single-player or multiplayer mode, trading, battling, and uncovering secrets across the open seas, with a focus on immersive exploration and strategic progression.",
    },
    {
        title: "KirbyPop AR/VR",
        image: "/projects/kirbypop.png",
        href: "https://github.com/Starlight-25/KirbyPop_ARVR",
        description:
            "An AR/VR mobile game developed in Unity for Android, where players tap on Kirbys appearing around them. The game blends fast-paced, touch-based gameplay with spatial awareness, highlighting my skills in creating intuitive AR/VR interactions for mobile platforms.",
    },
    {
        title: "Drilling Machine Digital Twin",
        image: "/projects/drilling-machine-digital-twin.png",
        href: "https://github.com/Starlight-25/DrillingMachine-DigitalTwin-public",
        description:
            "A Unity-based digital twin of a drilling machine, developed during my internship at Saipem SA. It simulates key functions and displays real-time sensor data, allowing interactive monitoring and immersive training.",
    },
    {
        title: "Elysian Realm Guide",
        image: "/projects/elysian-realm-guide.png",
        href: "https://github.com/Starlight-25/Elysian-Realm",
        description:
            "A React website with CSS that displays the Elysian Realm builds from the game Honkai Impact 3rd, allowing users to explore and visualize different character builds interactively.",
    },
    {
        title: "OCR – Word Searcher",
        image: "/projects/ocr-word-searcher.png",
        href: "https://github.com/The-TriOCR/word-searcher",
        description:
            "An image-based project that uses Optical Character Recognition (OCR) to analyze and solve crossword puzzles from photos. The system detects the grid, recognizes letters, and suggests possible word solutions using a custom algorithm.",
    },
    {
        title: "Task List",
        image: "/projects/task-list.png",
        href: "https://github.com/S4Returnees/Task-List",
        description:
            "A collaborative task management application developed in Rust with the Iced GUI library, built as a team project at EPITA. It supports task creation, sorting, categorization, recurring tasks, and a calendar view, with local JSON persistence and import/export features.",
    },
    {
        title: "SpotiFind",
        image: "/projects/spotifind.png",
        href: "https://github.com/Starlight-25/SpotiFind",
        description:
            "A high-performance music search platform built with Next.js (App Router) and TypeScript, developed from scratch as an integration challenge during my internship at Zelian. It leverages the Last.fm API for real-time search and exploration, with Supabase authentication and a favorites system synced across sessions.",
    },
    {
        title: "Dynamic Memory Allocator (libmalloc)",
        image: "/projects/libmalloc.png",
        description:
            "Custom implementation of malloc, free, calloc, and realloc in C on Linux, built as a shared library (libmalloc.so) with POSIX thread safety (pthread_mutex), mmap(2) / munmap(2) / mremap(2) management, and LD_PRELOAD injection."
    },
    {
        title: "Minimake — Simplified Build System",
        image: "/projects/minimake.png",
        description:
            "A C99 implementation of a UNIX make(1)-inspired build tool supporting Makefile parsing, variable expansion, dependency resolution via stat(2), pattern rules (%), and command execution in child /bin/sh processes."
    },
];

export default function Projects() {
    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <div className={pageStyles.header}>
                    <Reveal as="h1" duration={0.9} className={styles.title}>
                        <Sparkles>
                            <ShinyText>My Projects</ShinyText>
                        </Sparkles>
                    </Reveal>
                    <Reveal as="p" duration={0.9} delay={0.3} className={styles.subtitle}>
                        A collection of projects where I turn ideas into concrete
                        solutions, applying what I learn and pushing my skills further
                        with each challenge.
                    </Reveal>
                </div>

                <Divider/>

                <div className={pageStyles.grid}>
                    <ParticleWindows/>
                    {projects.map((project, i) => (
                        <ProjectCard
                            key={project.title}
                            image={project.image}
                            alt={project.title}
                            title={project.title}
                            href={project.href}
                            priority={i < 3}
                        >
                            {project.description}
                        </ProjectCard>
                    ))}
                </div>
            </main>
        </div>
    );
}
