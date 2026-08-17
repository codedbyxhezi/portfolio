import type { Metadata } from "next";
import Link from "next/link";
import styles from "./impressum.module.css";

export const metadata: Metadata = {
  title: "Impressum | Smixdev",
  description: "Impressum und Anbieterkennzeichnung von Smixdev.",
};

export default function ImpressumPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link
          href="/"
          className={styles.back}
          aria-label="Zurück zur Startseite"
        >
          <span aria-hidden="true">←</span>
          <span>Zurück</span>
        </Link>

        <h1 className={styles.title}>
          Impressum<span>.</span>
        </h1>

        <div className={styles.panel}>
          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              01
            </span>

            <div className={styles.content}>
              <h2>Angaben zum Anbieter</h2>

              <address className={styles.address}>
                <strong>Smixdev</strong>

                <span>
                  Inhaber: [VOR- UND NACHNAME]
                </span>

                <span>
                  [STRAẞE UND HAUSNUMMER]
                </span>

                <span>
                  [PLZ ORT]
                </span>

                <span>Deutschland</span>
              </address>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              02
            </span>

            <div className={styles.content}>
              <h2>Kontakt</h2>

              <div className={styles.contactList}>
                <div>
                  <span className={styles.label}>
                    E-Mail
                  </span>

                  <a href="mailto:[DEINE-EMAIL]">
                    [DEINE-EMAIL]
                  </a>
                </div>

                <div>
                  <span className={styles.label}>
                    Telefon
                  </span>

                  <a href="tel:[DEINE-TELEFONNUMMER]">
                    [DEINE-TELEFONNUMMER]
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              03
            </span>

            <div className={styles.content}>
              <h2>
                Umsatzsteuer-
                <wbr />
                Identifikationsnummer
              </h2>

              <p>
                Umsatzsteuer-Identifikationsnummer gemäß
                § 27a Umsatzsteuergesetz:
              </p>

              <p className={styles.emphasis}>
                [NUR EINTRAGEN, WENN VORHANDEN]
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              04
            </span>

            <div className={styles.content}>
              <h2>Haftung für Inhalte</h2>

              <p>
                Die Inhalte dieser Website wurden mit
                größtmöglicher Sorgfalt erstellt. Für die
                Richtigkeit, Vollständigkeit und Aktualität
                der Inhalte kann jedoch keine Gewähr
                übernommen werden.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              05
            </span>

            <div className={styles.content}>
              <h2>Haftung für Links</h2>

              <p>
                Diese Website kann Links zu externen Websites
                Dritter enthalten, auf deren Inhalte kein
                unmittelbarer Einfluss besteht. Für die
                Inhalte der verlinkten Seiten ist stets der
                jeweilige Anbieter oder Betreiber
                verantwortlich.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              06
            </span>

            <div className={styles.content}>
              <h2>Urheberrecht</h2>

              <p>
                Die durch Smixdev erstellten Inhalte und Werke
                auf dieser Website unterliegen dem geltenden
                Urheberrecht. Inhalte, Marken und Logos
                Dritter bleiben Eigentum der jeweiligen
                Rechteinhaber.
              </p>
            </div>
          </section>
        </div>

        <div className={styles.bottom}>
          <span>Smixdev</span>

          <span>
            Anbieterkennzeichnung
          </span>
        </div>
      </div>
    </main>
  );
}