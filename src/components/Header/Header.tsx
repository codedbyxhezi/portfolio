"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

const navigation = [
  {
    label: "Über mich",
    href: "#about",
    id: "about",
  },
  {
    label: "Leistungen",
    href: "#services",
    id: "services",
  },
  {
    label: "Projekte",
    href: "#projects",
    id: "projects",
  },
  {
    label: "Technologien",
    href: "#technologies",
    id: "technologies",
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
  if (type === "github") {
    return <GitHubIcon />;
  }

  return <LinkedInIcon />;
}

export default function Header() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  const [
    activeSection,
    setActiveSection,
  ] = useState("");

  useEffect(() => {
    let frameId: number | null = null;

    const updateHeader = () => {
      const scrollY =
        window.scrollY;

      setScrolled(scrollY > 20);

      const aboutSection =
        document.getElementById(
          "about"
        );

      if (!aboutSection) {
        setActiveSection("");
        return;
      }

      const aboutTop =
        aboutSection.getBoundingClientRect()
          .top + window.scrollY;

      /*
       * Hero:
       * Kein Menüpunkt aktiv.
       */
      if (
        scrollY <
        aboutTop - 160
      ) {
        setActiveSection("");
        return;
      }

      const activationOffset = 180;

      let currentSection = "";

      for (const item of navigation) {
        const section =
          document.getElementById(
            item.id
          );

        if (!section) {
          continue;
        }

        const sectionTop =
          section.getBoundingClientRect()
            .top + window.scrollY;

        if (
          scrollY +
            activationOffset >=
          sectionTop
        ) {
          currentSection =
            item.id;
        }
      }

      setActiveSection(
        currentSection
      );
    };

    const handleScroll = () => {
      if (frameId !== null) {
        return;
      }

      frameId =
        window.requestAnimationFrame(
          () => {
            updateHeader();

            frameId = null;
          }
        );
    };

    updateHeader();

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(
          frameId
        );
      }
    };
  }, []);

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      menuOpen ? "hidden" : "";

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (
        event.key === "Escape"
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <a
        href="#main"
        className={
          styles.skipLink
        }
      >
        Zum Inhalt springen
      </a>

      <header
        className={`${
          styles.header
        } ${
          scrolled
            ? styles.scrolled
            : ""
        }`}
      >
        <div
          className={styles.inner}
        >
          <a
            href="#home"
            className={styles.brand}
            aria-label="Smixdev – zur Startseite"
            onClick={closeMenu}
          >
            <Image
              src="/images/logo-smixdev.png"
              alt="Smixdev"
              width={260}
              height={84}
              sizes="(max-width: 650px) 126px, 178px"
              className={
                styles.logo
              }
            />
          </a>

          <nav
            className={
              styles.navigation
            }
            aria-label="Hauptnavigation"
          >
            {navigation.map(
              (item) => {
                const isActive =
                  activeSection ===
                  item.id;

                return (
                  <a
                    key={
                      item.id
                    }
                    href={
                      item.href
                    }
                    className={
                      isActive
                        ? styles.activeLink
                        : undefined
                    }
                    aria-current={
                      isActive
                        ? "location"
                        : undefined
                    }
                  >
                    {
                      item.label
                    }
                  </a>
                );
              }
            )}
          </nav>

          <div
            className={
              styles.actions
            }
          >
            <div
              className={
                styles.socials
              }
              aria-label="Social Media"
            >
              {socials.map(
                (social) => (
                  <a
                    key={
                      social.label
                    }
                    href={
                      social.href
                    }
                    className={
                      styles.socialLink
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} öffnen`}
                    title={
                      social.label
                    }
                  >
                    <SocialIcon
                      type={
                        social.type
                      }
                    />
                  </a>
                )
              )}
            </div>

            <a
              href="#contact"
              className={
                styles.contactButton
              }
            >
              <span>
                Projekt anfragen
              </span>

              <span
                className={
                  styles.ctaArrow
                }
                aria-hidden="true"
              >
                →
              </span>
            </a>

            <button
              type="button"
              className={`${
                styles.menuButton
              } ${
                menuOpen
                  ? styles.menuButtonOpen
                  : ""
              }`}
              aria-label={
                menuOpen
                  ? "Menü schließen"
                  : "Menü öffnen"
              }
              aria-expanded={
                menuOpen
              }
              aria-controls="mobile-navigation"
              onClick={() =>
                setMenuOpen(
                  (current) =>
                    !current
                )
              }
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`${
          styles.mobileMenu
        } ${
          menuOpen
            ? styles.mobileMenuOpen
            : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={
            styles.mobilePanel
          }
        >
          <div
            className={
              styles.mobileMenuTop
            }
          >
            <span>
              Navigation
            </span>

            <span>
              01 — 04
            </span>
          </div>

          <nav
            className={
              styles.mobileNavigation
            }
            aria-label="Mobile Navigation"
          >
            {navigation.map(
              (
                item,
                index
              ) => (
                <a
                  key={
                    item.id
                  }
                  href={
                    item.href
                  }
                  tabIndex={
                    menuOpen
                      ? 0
                      : -1
                  }
                  onClick={
                    closeMenu
                  }
                >
                  <span
                    className={
                      styles.mobileIndex
                    }
                    aria-hidden="true"
                  >
                    {String(
                      index +
                        1
                    ).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <span
                    className={
                      styles.mobileLabel
                    }
                  >
                    {
                      item.label
                    }
                  </span>

                  <span
                    className={
                      styles.mobileArrow
                    }
                    aria-hidden="true"
                  >
                    →
                  </span>
                </a>
              )
            )}
          </nav>

          <div
            className={
              styles.mobileFooter
            }
          >
            <div
              className={
                styles.mobileSocials
              }
              aria-label="Social Media"
            >
              {socials.map(
                (social) => (
                  <a
                    key={
                      social.label
                    }
                    href={
                      social.href
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={
                      menuOpen
                        ? 0
                        : -1
                    }
                    aria-label={`${social.label} öffnen`}
                  >
                    <SocialIcon
                      type={
                        social.type
                      }
                    />
                  </a>
                )
              )}
            </div>

            <a
              href="#contact"
              className={
                styles.mobileCta
              }
              tabIndex={
                menuOpen
                  ? 0
                  : -1
              }
              onClick={
                closeMenu
              }
            >
              <span>
                Projekt anfragen
              </span>

              <span
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}