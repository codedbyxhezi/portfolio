/* eslint-disable @next/next/no-img-element */

import styles from "./Technologies.module.css";

const DEVICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons";

const technologies = [
  {
    name: "Next.js",
    group: "Frontend",
    icon: `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
  },
  {
    name: "React",
    group: "Frontend",
    icon: `${DEVICON_BASE}/react/react-original.svg`,
  },
  {
    name: "TypeScript",
    group: "Frontend",
    icon: `${DEVICON_BASE}/typescript/typescript-original.svg`,
  },
  {
    name: "JavaScript",
    group: "Frontend",
    icon: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  },
  {
    name: "HTML",
    group: "Frontend",
    icon: `${DEVICON_BASE}/html5/html5-original.svg`,
  },
  {
    name: "CSS",
    group: "Frontend",
    icon: `${DEVICON_BASE}/css3/css3-original.svg`,
  },
  {
    name: "Node.js",
    group: "Backend",
    icon: `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  },
  {
    name: "REST APIs",
    group: "Backend",
    fallback: "API",
  },
  {
    name: "SQL",
    group: "Backend",
    fallback: "SQL",
  },
  {
    name: "Git",
    group: "Workflow",
    icon: `${DEVICON_BASE}/git/git-original.svg`,
  },
  {
    name: "GitHub",
    group: "Workflow",
    icon: `${DEVICON_BASE}/github/github-original.svg`,
  },
  {
    name: "Figma",
    group: "Workflow",
    icon: `${DEVICON_BASE}/figma/figma-original.svg`,
  },
];

export default function Technologies() {
  return (
    <section
      className={styles.technologies}
      id="technologies"
      aria-labelledby="technologies-title"
    >
      <div className={styles.container}>
        <h2
          className={styles.title}
          id="technologies-title"
        >
          Technologien<span>.</span>
        </h2>

        <div className={styles.panel}>
          <div className={styles.grid}>
            {technologies.map(
              (technology, index) => (
                <article
                  className={styles.technology}
                  key={technology.name}
                >
                  <span
                    className={styles.index}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <div
                    className={styles.iconShell}
                    aria-hidden="true"
                  >
                    {technology.icon ? (
                      <img
                        src={technology.icon}
                        alt=""
                        width="32"
                        height="32"
                        loading="lazy"
                        decoding="async"
                        className={styles.icon}
                      />
                    ) : (
                      <span
                        className={
                          styles.fallbackIcon
                        }
                      >
                        {technology.fallback}
                      </span>
                    )}
                  </div>

                  <div
                    className={
                      styles.techContent
                    }
                  >
                    <h3 className={styles.name}>
                      {technology.name}
                    </h3>

                    <span
                      className={styles.group}
                    >
                      {technology.group}
                    </span>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}