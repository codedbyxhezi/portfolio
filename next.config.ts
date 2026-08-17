import type { NextConfig } from "next";

const isDevelopment =
  process.env.NODE_ENV === "development";

/*
 * Content Security Policy
 *
 * Aktuell erlaubte externe Quelle:
 * - cdn.jsdelivr.net für die Devicon-SVGs
 *
 * Wenn später Analytics, externe Fonts, APIs,
 * Videos, Maps usw. hinzukommen, müssen sie hier
 * gezielt freigegeben werden.
 */
const contentSecurityPolicy = [
  "default-src 'self'",

  /*
   * Next.js erzeugt aktuell Inline-Skripte für die
   * Client-Hydration.
   *
   * unsafe-eval wird ausschließlich im Development
   * für die Entwicklungswerkzeuge freigegeben.
   */
  `script-src 'self' 'unsafe-inline'${
    isDevelopment
      ? " 'unsafe-eval'"
      : ""
  }`,

  /*
   * CSS / next/image können Inline-Styles benötigen.
   */
  "style-src 'self' 'unsafe-inline'",

  /*
   * Lokale Bilder + Next Image + Devicon CDN.
   */
  "img-src 'self' data: blob: https://cdn.jsdelivr.net",

  /*
   * next/font wird normalerweise lokal ausgeliefert.
   */
  "font-src 'self' data:",

  /*
   * WebSocket-Verbindungen sind nur für
   * Development/HMR erforderlich.
   */
  `connect-src 'self'${
    isDevelopment
      ? " ws: wss:"
      : ""
  }`,

  "media-src 'self' blob:",

  /*
   * Keine Flash-/Plugin-/Object-Inhalte.
   */
  "object-src 'none'",

  /*
   * Keine manipulierte <base>-URL zulassen.
   */
  "base-uri 'none'",

  /*
   * Formulare dürfen nur an unsere eigene
   * Origin gesendet werden.
   */
  "form-action 'self'",

  /*
   * Website darf nicht in fremde Frames
   * eingebettet werden.
   */
  "frame-ancestors 'none'",
  "frame-src 'none'",

  /*
   * Worker nur aus eigener Origin.
   */
  "worker-src 'self' blob:",

  "manifest-src 'self'",

  /*
   * In Produktion HTTP-Ressourcen auf HTTPS upgraden.
   */
  !isDevelopment
    ? "upgrade-insecure-requests"
    : "",
]
  .filter(Boolean)
  .join("; ");


/* ==========================================================
   SECURITY HEADERS
========================================================== */

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },

  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },

  {
    key: "X-Frame-Options",
    value: "DENY",
  },

  {
    key: "Referrer-Policy",
    value:
      "strict-origin-when-cross-origin",
  },

  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },

  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },

  /*
   * HSTS nur in Produktion.
   *
   * Kein includeSubDomains / preload, solange
   * nicht sicher ist, dass wirklich jede spätere
   * Subdomain ausschließlich HTTPS verwendet.
   */
  ...(!isDevelopment
    ? [
        {
          key: "Strict-Transport-Security",
          value:
            "max-age=31536000",
        },
      ]
    : []),
];


/* ==========================================================
   NEXT CONFIG
========================================================== */

const nextConfig: NextConfig = {
  /*
   * Entfernt:
   *
   * X-Powered-By: Next.js
   */
  poweredByHeader: false,

  /*
   * Next/Image darf nur lokale Dateien innerhalb
   * von /public/images verwenden.
   *
   * Die Devicon-SVGs werden bewusst direkt über
   * <img> geladen und sind davon nicht betroffen.
   */
  images: {
    localPatterns: [
      {
        pathname: "/images/**",
        search: "",
      },
    ],
  },

  /*
   * Security Headers für sämtliche Routen.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;