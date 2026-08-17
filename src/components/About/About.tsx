import styles from "./About.module.css";

const profileCards = [
  {
    number: "01",
    title: "Klarheit vor Komplexität.",
    text:
      "Eine gute Website muss nicht kompliziert wirken. Struktur, Inhalt und Gestaltung sollen Besuchern sofort vermitteln, worum es geht, was angeboten wird und warum das Unternehmen die richtige Wahl ist.",
  },
  {
    number: "02",
    title: "Code mit Substanz.",
    text:
      "Ich entwickle Websites und Webanwendungen mit einem klaren technischen Fundament. Saubere Komponenten, wartbarer Code und eine durchdachte Architektur sorgen dafür, dass Projekte langfristig stabil bleiben.",
  },
  {
    number: "03",
    title: "Design mit einer Aufgabe.",
    text:
      "Gestaltung ist für mich kein Selbstzweck. Typografie, Abstände, Farben und visuelle Hierarchie werden gezielt eingesetzt, damit Inhalte verständlich bleiben und Marken professionell auftreten.",
  },
  {
    number: "04",
    title: "Für Menschen entwickelt.",
    text:
      "Digitale Produkte müssen auf unterschiedlichen Geräten zuverlässig funktionieren. Responsive Layouts, verständliche Navigation und Barrierefreiheit gehören deshalb von Anfang an zur Entwicklung.",
  },
  {
    number: "05",
    title: "Performance gehört zum Produkt.",
    text:
      "Eine schnelle Website fühlt sich besser an, schafft Vertrauen und reduziert unnötige Wartezeit. Deshalb achte ich auf effiziente Assets, schlanken Code und eine möglichst performante technische Umsetzung.",
  },
  {
    number: "06",
    title: "Direkte Zusammenarbeit.",
    text:
      "Von der ersten Idee bis zum fertigen Produkt bleibt der Prozess nachvollziehbar. Entscheidungen orientieren sich nicht an Trends, sondern daran, was das Projekt tatsächlich braucht und welches Ziel erreicht werden soll.",
  },
];

export default function About() {
  return (
    <section
      className={styles.about}
      id="about"
      aria-labelledby="profile-title"
    >
      <div className={styles.container}>
        <h2
          className={styles.title}
          id="profile-title"
        >
          Profil<span>.</span>
        </h2>

        <div className={styles.grid}>
          {profileCards.map((card) => (
            <article
              className={styles.card}
              key={card.number}
            >
              <span
                className={styles.number}
                aria-hidden="true"
              >
                {card.number}
              </span>

              <div className={styles.cardContent}>
                <h3>{card.title}</h3>

                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}