import styles from "./Projects.module.css";

const projects = [
  {
    number: "01",
    type: "Unternehmenswebsite",
    title: "Corporate Website",
    description:
      "Eine moderne Unternehmenswebsite mit klarer Positionierung, strukturierter Nutzerführung und einem technischen Fundament für hohe Performance und langfristige Erweiterbarkeit.",
    stack: ["Next.js", "TypeScript", "Responsive", "SEO"],
    featured: true,
  },
  {
    number: "02",
    type: "Webanwendung",
    title: "Client Portal",
    description:
      "Eine individuell entwickelte Webanwendung mit übersichtlicher Oberfläche, klaren Prozessen und einer Architektur, die auch bei wachsendem Funktionsumfang wartbar bleibt.",
    stack: ["React", "TypeScript", "API", "Backend"],
    featured: false,
  },
  {
    number: "03",
    type: "Redesign",
    title: "Digital Redesign",
    description:
      "Technische und visuelle Überarbeitung einer bestehenden Website mit Fokus auf Nutzerführung, Geschwindigkeit, Responsive Design und einen professionelleren Markenauftritt.",
    stack: ["UI / UX", "Performance", "Accessibility", "SEO"],
    featured: false,
  },
];

export default function Projects() {
  return (
    <section
      className={styles.projects}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className={styles.container}>
        <h2
          className={styles.title}
          id="projects-title"
        >
          Projekte<span>.</span>
        </h2>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article
              className={`${styles.project} ${
                project.featured ? styles.featured : ""
              }`}
              key={project.number}
            >
              <div className={styles.preview}>
                <div className={styles.previewTop}>
                  <span
                    className={styles.previewNumber}
                    aria-hidden="true"
                  >
                    {project.number}
                  </span>

                  <span className={styles.previewType}>
                    {project.type}
                  </span>
                </div>

                <div
                  className={styles.previewContent}
                  aria-hidden="true"
                >
                  <div className={styles.previewHeadline}>
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className={styles.previewLayout}>
                    <div className={styles.previewBlockLarge} />

                    <div className={styles.previewBlocks}>
                      <div />
                      <div />
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.projectContent}>
                <div className={styles.projectHeading}>
                  <span className={styles.number}>
                    {project.number}
                  </span>

                  <h3>{project.title}</h3>
                </div>

                <p className={styles.description}>
                  {project.description}
                </p>

                <div className={styles.footer}>
                  <ul
                    className={styles.stack}
                    aria-label={`Technologien für ${project.title}`}
                  >
                    {project.stack.map((technology) => (
                      <li key={technology}>
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <span className={styles.caseLink}>
                    Case Study
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}