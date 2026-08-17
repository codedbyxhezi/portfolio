import type { Metadata } from "next";
import Link from "next/link";
import styles from "./datenschutz.module.css";

export const metadata: Metadata = {
  title: "Datenschutz | Smixdev",
  description: "Datenschutzerklärung von Smixdev.",
};

export default function DatenschutzPage() {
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
          Datenschutz<span>.</span>
        </h1>

        <div className={styles.panel}>
          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              01
            </span>

            <div className={styles.content}>
              <h2>Verantwortlicher</h2>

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

                <a href="mailto:[DEINE-EMAIL]">
                  [DEINE-EMAIL]
                </a>
              </address>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              02
            </span>

            <div className={styles.content}>
              <h2>Allgemeine Hinweise</h2>

              <p>
                Personenbezogene Daten sind alle Informationen,
                die sich auf eine identifizierte oder
                identifizierbare natürliche Person beziehen.
                Wir verarbeiten personenbezogene Daten nur,
                soweit dies für den Betrieb dieser Website,
                zur Kommunikation oder zur Erfüllung
                gesetzlicher Pflichten erforderlich ist.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              03
            </span>

            <div className={styles.content}>
              <h2>Hosting und Server-Logfiles</h2>

              <p>
                Beim Aufruf dieser Website verarbeitet der
                eingesetzte Hosting-Anbieter technisch
                erforderliche Verbindungsdaten. Dazu können
                insbesondere IP-Adresse, Datum und Uhrzeit des
                Abrufs, aufgerufene Datei oder Seite,
                übertragene Datenmenge, Referrer-URL,
                Browsertyp und Betriebssystem gehören.
              </p>

              <p>
                Diese Verarbeitung dient der sicheren,
                stabilen und fehlerfreien Bereitstellung der
                Website.
              </p>

              <div className={styles.notice}>
                <strong>Hosting-Anbieter ergänzen</strong>

                <span>
                  [NAME DES HOSTERS]
                </span>

                <span>
                  [ANSCHRIFT DES HOSTERS]
                </span>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              04
            </span>

            <div className={styles.content}>
              <h2>Devicon und jsDelivr CDN</h2>

              <p>
                Zur Darstellung von Logos verwendeter
                Technologien werden SVG-Dateien aus dem
                Open-Source-Projekt Devicon über das Content
                Delivery Network jsDelivr geladen.
              </p>

              <p>
                Beim Laden dieser Dateien stellt der Browser
                eine direkte Verbindung zu Servern des CDN
                her. Hierbei können technisch erforderliche
                Verbindungsdaten wie insbesondere die
                IP-Adresse sowie Informationen zum
                angeforderten Inhalt und zum verwendeten
                Browser verarbeitet werden.
              </p>

              <p>
                Die Einbindung dient der effizienten und
                einheitlichen Bereitstellung der auf der
                Website dargestellten Technologie-Logos.
              </p>

              <div className={styles.notice}>
                <strong>Eingebundener Dienst</strong>

                <span>
                  jsDelivr / Devicon
                </span>

                <span>
                  Version: Devicon v2.17.0
                </span>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              05
            </span>

            <div className={styles.content}>
              <h2>Kontakt per E-Mail</h2>

              <p>
                Wenn du uns per E-Mail kontaktierst, werden die
                von dir übermittelten Angaben verarbeitet, um
                deine Anfrage zu bearbeiten und gegebenenfalls
                die weitere Kommunikation zu führen.
              </p>

              <p>
                Die übermittelten Daten werden nur so lange
                gespeichert, wie dies für die Bearbeitung der
                Anfrage oder aufgrund gesetzlicher
                Aufbewahrungspflichten erforderlich ist.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              06
            </span>

            <div className={styles.content}>
              <h2>Externe Links</h2>

              <p>
                Diese Website enthält Links zu externen
                Angeboten, insbesondere GitHub und LinkedIn.
                Beim bloßen Anzeigen dieser Website wird über
                diese Links keine Verbindung zu den
                jeweiligen Plattformen hergestellt. Erst wenn
                du einen solchen Link aufrufst, verlässt du
                diese Website und es gelten die
                Datenschutzbestimmungen des jeweiligen
                Anbieters.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              07
            </span>

            <div className={styles.content}>
              <h2>Cookies und Tracking</h2>

              <p>
                Soweit keine zusätzlichen Analyse-,
                Marketing- oder Trackingdienste eingebunden
                werden, verwendet diese Website keine
                optionalen Tracking- oder Marketing-Cookies.
              </p>

              <p>
                Sollten später entsprechende Dienste
                eingebunden werden, muss diese
                Datenschutzerklärung vor deren Einsatz
                entsprechend ergänzt und – soweit rechtlich
                erforderlich – eine wirksame Einwilligung
                eingeholt werden.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              08
            </span>

            <div className={styles.content}>
              <h2>Deine Rechte</h2>

              <p>
                Unter den gesetzlichen Voraussetzungen hast du
                insbesondere das Recht auf Auskunft,
                Berichtigung, Löschung, Einschränkung der
                Verarbeitung und Datenübertragbarkeit.
              </p>

              <p>
                Außerdem kannst du einer Verarbeitung
                widersprechen, soweit die gesetzlichen
                Voraussetzungen dafür vorliegen, sowie eine
                erteilte Einwilligung mit Wirkung für die
                Zukunft widerrufen.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              09
            </span>

            <div className={styles.content}>
              <h2>Beschwerderecht</h2>

              <p>
                Du hast das Recht, dich bei einer zuständigen
                Datenschutzaufsichtsbehörde zu beschweren,
                wenn du der Ansicht bist, dass die
                Verarbeitung deiner personenbezogenen Daten
                gegen datenschutzrechtliche Vorschriften
                verstößt.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <span className={styles.number} aria-hidden="true">
              10
            </span>

            <div className={styles.content}>
              <h2>Aktualität</h2>

              <p>
                Diese Datenschutzerklärung wird angepasst,
                wenn sich eingesetzte Dienste, technische
                Funktionen oder gesetzliche Anforderungen
                ändern.
              </p>

              <p className={styles.date}>
                Stand: August 2026
              </p>
            </div>
          </section>
        </div>

        <div className={styles.bottom}>
          <span>Smixdev</span>

          <span>
            Datenschutz
          </span>
        </div>
      </div>
    </main>
  );
}