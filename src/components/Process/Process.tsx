import styles from "./Process.module.css";

const steps = [
  {
    number: "01",
    title: "Verstehen",
    text:
      "Am Anfang stehen Ziel, Zielgruppe und Anforderungen. Wir klären, was die Website oder Anwendung erreichen soll und welche Inhalte und Funktionen dafür wirklich notwendig sind.",
  },
  {
    number: "02",
    title: "Konzipieren",
    text:
      "Aus den Anforderungen entsteht eine klare Struktur. Seiten, Nutzerführung und technische Architektur werden so geplant, dass Gestaltung und Entwicklung auf einem stabilen Fundament aufbauen.",
  },
  {
    number: "03",
    title: "Entwickeln",
    text:
      "Das Konzept wird in ein performantes und responsives Produkt umgesetzt. Dabei stehen sauberer Code, Barrierefreiheit und eine zuverlässige technische Basis im Mittelpunkt.",
  },
  {
    number: "04",
    title: "Veröffentlichen",
    text:
      "Vor dem Launch werden Darstellung, Funktionen und Performance geprüft. Danach kann das Produkt veröffentlicht und bei Bedarf kontinuierlich weiterentwickelt werden.",
  },
];

export default function Process() {
  return (
    <section
      className={styles.process}
      id="process"
      aria-labelledby="process-title"
    >
      <div className={styles.container}>
        <h2
          className={styles.title}
          id="process-title"
        >
          Ablauf<span>.</span>
        </h2>

        <div className={styles.panel}>
          <div
            className={styles.track}
            aria-hidden="true"
          >
            <span />
          </div>

          <div className={styles.steps}>
            {steps.map((step) => (
              <article
                className={styles.step}
                key={step.number}
              >
                <div className={styles.stepTop}>
                  <span
                    className={styles.number}
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <span
                    className={styles.point}
                    aria-hidden="true"
                  />
                </div>

                <div className={styles.content}>
                  <h3>{step.title}</h3>

                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}