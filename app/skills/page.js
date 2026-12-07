import Divider from "../components/Divider";
import Pop from "../components/Pop";
import Reveal from "../components/Reveal";
import ShinyText from "../components/ShinyText";
import SkillChip from "../components/SkillChip";
import Sparkles from "../components/Sparkles";
import styles from "../page.module.css";
import pageStyles from "./page.module.css";

const languages = [
    {name: "Bash", icon: "bash"},
    {name: "C", icon: "c"},
    {name: "C++", icon: "cpp"},
    {name: "C#", icon: "csharp"},
    {name: "CSS", icon: "css"},
    {name: "HTML", icon: "html5"},
    {name: "Java", icon: "java"},
    {name: "JavaScript", icon: "javascript"},
    {name: "JSON", icon: "json"},
    {name: "LaTeX", icon: "latex"},
    {name: "Lua", icon: "lua"},
    {name: "OCaml", icon: "ocaml"},
    {name: "PostgreSQL", icon: "sql"},
    {name: "Python", icon: "python"},
    {name: "React", icon: "react"},
    {name: "Rust", icon: "rust"},
    {name: "TypeScript", icon: "typescript"},
];

const software = [
    {name: "Adobe After Effects", icon: "aftereffects"},
    {name: "Adobe Illustrator", icon: "illustrator"},
    {name: "Adobe Lightroom"},
    {name: "Adobe Photoshop", icon: "photoshop"},
    {name: "Adobe Premiere Pro", icon: "premierepro"},
    {name: "Blender", icon: "blender"},
    {name: "JetBrains Rider", icon: "rider"},
    {name: "JetBrains WebStorm", icon: "webstorm"},
    {name: "JetBrains CLion", icon: "clion"},
    {name: "Notion", icon: "notion"},
    {name: "Unity", icon: "unity"},
    {name: "VS Code", icon: "vscode"},
];

const systemsAndTools = [
    {name: "Linux", icon: "linux"},
    {name: "Windows", icon: "windows11"},
    {name: "POSIX / UNIX"},
    {name: "Git", icon: "git"},
    {name: "Vim", icon: "vim"},
    {name: "Make / Makefiles"},
    {name: "GCC / Clang", icon: "gcc"},
    {name: "GDB"},
    {name: "Valgrind"},
    {name: "Criterion"},
    {name: "x86-64 Assembly"},
    {name: "TCP/IP & HTTP/HTTPS"},
];

const softSkills = [
    "Project management and planning",
    "Organization and work structuring",
    "Problem analysis and solving",
    "Critical thinking and decision making",
    "Time management and task prioritization",
    "Teamwork and team coordination",
    "Documentation and effective communication",
    "Adaptability",
    "Creativity and innovation",
    "Aesthetic sense",
    "Communication techniques",
];

function SkillGroup({label, items}) {
    return (
        <div className={pageStyles.group}>
            <Reveal as="h3" whenVisible stagger={0.05} className={pageStyles.groupTitle}>
                {label}
            </Reveal>
            <div className={pageStyles.chips}>
                {items.map((item) => (
                    <Pop key={item.name} whenVisible stagger={0.05}>
                        <SkillChip icon={item.icon}>{item.name}</SkillChip>
                    </Pop>
                ))}
            </div>
        </div>
    );
}

export default function Skills() {
    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <div className={pageStyles.header}>
                    <Reveal as="h1" duration={0.9} className={styles.title}>
                        <Sparkles>
                            <ShinyText>Skills</ShinyText>
                        </Sparkles>
                    </Reveal>
                    <Reveal as="p" duration={0.9} delay={0.3} className={styles.subtitle}>
                        The languages, tools, and abilities I rely on to bring projects
                        to life, on both the technical and human side.
                    </Reveal>
                </div>

                <Divider/>

                <section className={pageStyles.section}>
                    <Reveal as="h2" whenVisible className={styles.sectionTitle}>
                        Hard Skills
                    </Reveal>
                    <SkillGroup label="Languages" items={languages}/>
                    <SkillGroup label="Software" items={software}/>
                    <SkillGroup label="Systems & Tools" items={systemsAndTools}/>
                </section>

                <Divider/>

                <section className={pageStyles.section}>
                    <Reveal as="h2" whenVisible className={styles.sectionTitle}>
                        Soft Skills
                    </Reveal>
                    <ul className={pageStyles.softSkillsList}>
                        {softSkills.map((skill) => (
                            <li key={skill} className={pageStyles.softSkillsItem}>
                                <Pop whenVisible stagger={0.05} className={pageStyles.softSkillsDot}/>
                                <Reveal whenVisible stagger={0.05} className={pageStyles.softSkillsText}>
                                    {skill}
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
        </div>
    );
}
