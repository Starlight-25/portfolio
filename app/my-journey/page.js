import Divider from "../components/Divider";
import GoogleReview from "../components/GoogleReview";
import MatchHeightRow from "../components/MatchHeightRow";
import Reveal from "../components/Reveal";
import ShinyText from "../components/ShinyText";
import Slideshow from "../components/Slideshow";
import Sparkles from "../components/Sparkles";
import styles from "../page.module.css";
import entryStyles from "./page.module.css";

const lyceePhotos = [
    {src: "/journey/lycee/lycee.jpg", alt: "Lycée Sainte-Thérèse"},
    {src: "/journey/lycee/arrivee-lycee.jpg", alt: "Arrival at Institution Sainte-Thérèse"},
    {src: "/journey/lycee/prom-group.jpg", alt: "Graduation prom with friends"},
    {src: "/journey/lycee/prom-duo.jpg", alt: "Graduation prom"},
    {src: "/journey/lycee/yearbook.jpg", alt: "Lycée Sainte-Thérèse yearbook"},
];

const epitaPhotos = [
    {src: "/journey/epita/epita.jpg", alt: "EPITA neon sign"},
    {src: "/journey/epita/epita-campus.jpg", alt: "EPITA campus"},
    {src: "/journey/epita/epita-group.jpg", alt: "EPITA classmates"},
    {src: "/journey/epita/epita-fireworks.jpg", alt: "EPITA campus fireworks"},
];

const saipemPhotos = [
    {src: "/journey/saipem/saipem.jpg", alt: "Saipem"},
    {src: "/journey/saipem/saipem-office.jpg", alt: "Landscape office building"},
    {src: "/journey/saipem/saipem-desk.jpg", alt: "Saipem desk"},
    {src: "/journey/saipem/drilling-machine.png", alt: "Drilling machine digital twin"},
    {src: "/journey/saipem/saipem-team.jpg", alt: "Saipem team lunch"},
    {src: "/journey/saipem/saipem-la-defense.jpg", alt: "La Défense"},
];

const tommyPhotos = [
    {src: "/journey/tommy/tommy-facade.jpg", alt: "Tommy Hilfiger Capucines storefront"},
    {src: "/journey/tommy/tommy-store.jpg", alt: "Tommy Hilfiger store interior"},
    {src: "/journey/tommy/tommy-accessories.jpg", alt: "Tommy Hilfiger accessories display"},
    {src: "/journey/tommy/tommy-team.jpg", alt: "Tommy Hilfiger team"},
];

export default function MyJourney() {
    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <div className={entryStyles.header}>
                    <Reveal as="h1" duration={0.9} className={styles.title}>
                        <Sparkles>
                            <ShinyText>My Journey</ShinyText>
                        </Sparkles>
                    </Reveal>
                    <Reveal as="p" duration={0.9} delay={0.3} className={styles.subtitle}>
                        A path shaped by my studies, internships, and professional
                        experiences, where each step has helped me grow and define my
                        goals.
                    </Reveal>
                </div>

                <Divider className={entryStyles.headerDivider}/>

                <MatchHeightRow photo={Slideshow} photoProps={{images: lyceePhotos}}>
                    <p className={entryStyles.period}>
                        Institution Sainte-Thérèse, Rambouillet - 2019–2024
                    </p>
                    <p className={styles.paragraph}>
                        During high school in my penultimate year, I specialized in
                        Mathematics, Physics, and Modern Languages (LLCE). I graduated
                        with honors (&quot;Très Bien&quot;) in the Baccalauréat, with
                        Mathematics and Physics. In addition, I took Ancient Greek and
                        Advanced Mathematics courses. In my final year (terminale), I
                        also took part in an extracurricular project, working with a
                        group of students to create a yearbook in English.
                    </p>
                </MatchHeightRow>

                <Divider/>

                <MatchHeightRow
                    photo={Slideshow}
                    photoProps={{images: epitaPhotos}}
                    photoPosition="left"
                >
                    <p className={entryStyles.period}>EPITA - 2024-2027</p>
                    <p className={styles.paragraph}>
                        I am a first-year engineering student (ING1, Class of 2029) at EPITA, a leading French
                        engineering school specializing in computer science and IT, after completing the International
                        Preparatory Cycle (English Section, 2024–2026). Building on strong foundations in programming,
                        algorithms, and software engineering, I am now working on core engineering projects and
                        preparing for my mandatory software/systems internship.
                    </p>
                </MatchHeightRow>

                <Divider/>

                <MatchHeightRow photo={Slideshow} photoProps={{images: saipemPhotos}}>
                    <p className={entryStyles.period}>Internship in Saipem SA - June-July 2025</p>
                    <p className={styles.paragraph}>
                        Saipem S.A. is a company specialized in engineering,
                        construction, and services for the energy, oil, gas, and
                        infrastructure sectors, often handling complex projects in
                        challenging environments such as deep offshore or desert areas.
                        During a two-month internship, I developed a digital twin of a
                        drilling machine, gaining hands-on experience in industrial
                        modeling and simulation.
                    </p>
                </MatchHeightRow>

                <Divider/>

                <MatchHeightRow
                    photo={Slideshow}
                    photoProps={{images: tommyPhotos}}
                    photoPosition="left"
                >
                    <p className={entryStyles.period}>
                        Retail Internship at Tommy Hilfiger, Paris (Capucines) - December
                        2025 – February 2026
                    </p>
                    <p className={styles.paragraph}>
                        Tommy Hilfiger&apos;s Capucines store in Paris is the
                        brand&apos;s largest boutique in Europe. During this retail
                        internship, I developed strong sales techniques while assisting
                        customers, and took part in restocking, tidying, and
                        merchandising to keep the store&apos;s presentation impeccable.
                        This experience sharpened my sense of aesthetics and attention to
                        detail. I was proud to receive a positive Google review from a
                        customer as early as my second week.
                    </p>
                    <GoogleReview
                        href="https://maps.app.goo.gl/Sw3AawtADyxVrngD9"
                        avatar="https://lh3.googleusercontent.com/a/ACg8ocK54OHID1af5AMIlZy3hsEVz15ceZBSldcJFEux8t_TiX8QY_w=w144-h144-p-rp-mo-ba12-br100"
                        name="Tetiana Kozachuk"
                        rating={5}
                        relativeTime="il y a 5 mois"
                        visitInfo="Visité en janvier"
                    >
                        Je tiens à exprimer ma grande satisfaction concernant le service
                        exceptionnel fourni par le vendeur-conseiller Jerome au magasin
                        Tommy Hilfiger. Dès mon arrivée, il s&apos;est montré très
                        accueillant, professionnel et attentif à mes besoins. Grâce à ses
                        conseils pertinents, sa parfaite connaissance des produits et son
                        sens du détail, j&apos;ai pu faire un excellent choix en toute
                        confiance. Jerome a su créer une expérience d&apos;achat agréable
                        et personnalisée. Un grand merci pour son amabilité et son
                        professionnalisme. Je recommande vivement ce magasin et tout
                        particulièrement Jerome !
                    </GoogleReview>
                </MatchHeightRow>
            </main>
        </div>
    );
}
