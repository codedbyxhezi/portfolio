import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

const navigation = [
  {
    label: "Profil",
    href: "#about",
  },
  {
    label: "Leistungen",
    href: "#services",
  },
  {
    label: "Projekte",
    href: "#projects",
  },
  {
    label: "Technologien",
    href: "#technologies",
  },
  {
    label: "Ablauf",
    href: "#process",
  },
  {
    label: "Kontakt",
    href: "#contact",
  },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/DEIN-USERNAME",
    type: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/DEIN-USERNAME/",
    type: "linkedin",
  },
];

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12 2C6.477 2 2 6.486 2 12.02c0 4.428 2.865 8.184 6.839 9.504.5.093.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.344-3.369-1.344-.455-1.159-1.11-1.468-1.11-1.468-.908-.622.069-.609.069-.609 1.004.071 1.532 1.032 1.532 1.032.892 1.532 2.341 1.09 2.91.834.091-.648.349-1.09.635-1.341-2.221-.253-4.555-1.113-4.555-4.953 0-1.094.39-1.988 1.03-2.689-.103-.254-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.027A9.54 9.54 0 0 1 12 6.84a9.54 9.54 0 0 1 2.504.337c1.909-1.297 2.748-1.027 2.748-1.027.546 1.378.203 2.396.1 2.65.64.701 1.028 1.595 1.028 2.689 0 3.85-2.337 4.697-4.566 4.946.359.31.679.923.679 1.861 0 1.344-.012 2.428-.012 2.758 0 .268.18.58.688.481A10.02 10.02 0 0 0 22 12.02C22 6.486 17.523 2 12 2Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M6.94 8.5H3.56V19h3.38V8.5ZM5.25 3A1.96 1.96 0 1 0 5.25 6.92 1.96 1.96 0 0 0 5.25 3ZM20.44 13.05c0-3.17-1.69-4.64-3.95-4.64-1.82 0-2.63 1-3.09 1.7V8.5h-3.38c.04 1.07 0 10.5 0 10.5h3.38v-5.86c0-.31.02-.63.12-.85.25-.63.82-1.28 1.78-1.28 1.26 0 1.76.96 1.76 2.36V19h3.38v-5.95Z"
      />
    </svg>
  );
}

function SocialIcon({
  type,
}: {
  type: string;
}) {
  return type === "github" ? (
    <GitHubIcon />
  ) : (
    <LinkedInIcon />
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.panel}>
          <div className={styles.top}>
            <div className={styles.brandArea}>
              <a
                href="#home"
                className={styles.brand}
                aria-label="Smixdev – zur Startseite"
              >
                <Image
                  src="/images/logo-smixdev.png"
                  alt="Smixdev"
                  width={260}
                  height={84}
                  sizes="(max-width: 650px) 140px, 180px"
                  className={styles.logo}
                />
              </a>

              <p className={styles.tagline}>
                Fullstack Webdevelopment für
                moderne Websites und
                Webanwendungen.
              </p>
            </div>

            <nav
              className={styles.navigation}
              aria-label="Footer Navigation"
            >
              {navigation.map((item) => (
                <a
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className={styles.socialArea}>
              <span className={styles.socialLabel}>
                Connect
              </span>

              <div
                className={styles.socials}
                aria-label="Social Media"
              >
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} öffnen`}
                    title={social.label}
                  >
                    <SocialIcon
                      type={social.type}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.bottom}>
            <p>
              © {year} Smixdev
            </p>

            <div className={styles.legal}>
              <Link href="/impressum">
                Impressum
              </Link>

              <span aria-hidden="true">
                /
              </span>

              <Link href="/datenschutz">
                Datenschutz
              </Link>
            </div>

            <p className={styles.credit}>
              Design & Entwicklung
              <span> Smixdev</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}