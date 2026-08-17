import styles from "./Contact.module.css";

const email = "hello@example.com";

export default function Contact() {
  return (
    <section
      className={styles.contact}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={styles.container}>
        <h2
          className={styles.title}
          id="contact-title"
        >
          Kontakt<span>.</span>
        </h2>

        <div className={styles.panel}>
          <div className={styles.content}>
            <span className={styles.number} aria-hidden="true">
              01 / Kontakt
            </span>

            <h3>
              Eine Idee?
              <span> Lass uns darüber sprechen.</span>
            </h3>

            <p>
              Du planst eine neue Website, eine Webanwendung
              oder möchtest ein bestehendes Projekt
              weiterentwickeln? Schreib mir kurz, worum es
              geht. Ich melde mich persönlich bei dir.
            </p>
          </div>

          <div className={styles.details}>
            <div className={styles.detail}>
              <span className={styles.label}>
                E-Mail
              </span>

              <a href={`mailto:${email}`}>
                {email}
              </a>
            </div>

            <div className={styles.detail}>
              <span className={styles.label}>
                Zusammenarbeit
              </span>

              <span className={styles.value}>
                Remote · Deutschland
              </span>
            </div>

            <div className={styles.detail}>
              <span className={styles.label}>
                Projekte
              </span>

              <span className={styles.value}>
                Websites · Webanwendungen
              </span>
            </div>

            <a
              href={`mailto:${email}?subject=Projektanfrage%20an%20Smixdev`}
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
      </div>
    </section>
  );
}