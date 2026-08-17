import styles from "./Services.module.css";

const services = [
  {
    number: "01",
    title: "Websites",
    text:
      "Individuelle Unternehmenswebsites, die professionell auftreten, Vertrauen schaffen und Besucher gezielt zu einer Anfrage führen.",
    meta: "Konzeption · Design · Entwicklung",
  },
  {
    number: "02",
    title: "Webanwendungen",
    text:
      "Maßgeschneiderte Anwendungen für digitale Prozesse, interne Tools oder individuelle Plattformen – entwickelt passend zu den tatsächlichen Anforderungen.",
    meta: "Frontend · Backend · APIs",
  },
  {
    number: "03",
    title: "Redesign",
    text:
      "Bestehende Websites werden visuell und technisch neu gedacht. Klarere Struktur, bessere Nutzerführung und ein moderner professioneller Auftritt.",
    meta: "UI · UX · Responsive",
  },
  {
    number: "04",
    title: "Optimierung",
    text:
      "Performance, technische Qualität und Barrierefreiheit werden gezielt verbessert, damit die Website schneller, stabiler und langfristig wartbar bleibt.",
    meta: "Performance · Accessibility · Qualität",
  },
];

export default function Services() {
  return (
    <section
      className={styles.services}
      id="services"
      aria-labelledby="services-title"
    >
      <div className={styles.container}>
        <h2
          className={styles.title}
          id="services-title"
        >
          Leistungen<span>.</span>
        </h2>

        <div className={styles.list}>
          {services.map((service) => (
            <article
              className={styles.service}
              key={service.number}
            >
              <span
                className={styles.number}
                aria-hidden="true"
              >
                {service.number}
              </span>

              <div className={styles.content}>
                <h3>{service.title}</h3>

                <p>{service.text}</p>
              </div>

              <p className={styles.meta}>
                {service.meta}
              </p>
            </article>
          ))}
        </div>

        <div className={styles.action}>
          <a
            href="#contact"
            className={styles.cta}
          >
            <span>Projekt besprechen</span>

            <span
              className={styles.ctaArrow}
              aria-hidden="true"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}