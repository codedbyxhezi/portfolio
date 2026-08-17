import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section
      className={styles.hero}
      id="home"
      aria-labelledby="hero-title"
    >
      {/* Decorative hero background */}
      <div
        className={styles.background}
        aria-hidden="true"
      >
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          preload
          sizes="100vw"
          className={styles.backgroundImage}
        />
      </div>

      {/* Keeps black/gold content readable over the image */}
      <div
        className={styles.overlay}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span
              className={styles.eyebrowDot}
              aria-hidden="true"
            />

            <span>
              Fullstack Webdeveloper
            </span>
          </div>

          <h1
            className={styles.title}
            id="hero-title"
          >
            Websites, die
            <span>Kunden gewinnen.</span>
          </h1>

          <p className={styles.description}>
            Individuelle Websites und Webanwendungen für
            Unternehmen, die professionell auftreten,
            Vertrauen schaffen und mehr qualifizierte
            Anfragen gewinnen wollen.
          </p>

          <div className={styles.actions}>
            <a
              href="#contact"
              className={styles.primaryButton}
            >
              <span>
                Projekt anfragen
              </span>

              <span
                className={styles.buttonArrow}
                aria-hidden="true"
              >
                ↗
              </span>
            </a>

            <a
              href="#projects"
              className={styles.secondaryButton}
            >
              <span>
                Projekte ansehen
              </span>

              <span
                className={styles.buttonArrow}
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.bottomText}>
            Next.js · TypeScript · Fullstack
          </span>

          <a
            href="#about"
            className={styles.scroll}
            aria-label="Weiter zum Bereich Über mich"
          >
            <span>Scroll</span>

            <span aria-hidden="true">
              ↓
            </span>
          </a>

          <span className={styles.bottomText}>
            Websites · Webanwendungen
          </span>
        </div>
      </div>
    </section>
  );
}