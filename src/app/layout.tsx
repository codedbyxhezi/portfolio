import type {
  CSSProperties,
  ReactNode,
} from "react";

import type { Metadata } from "next";

import {
  Inter,
  Manrope,
} from "next/font/google";

import "./globals.css";


/* ==========================================================
   FONTS
========================================================== */

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});


/* ==========================================================
   METADATA
========================================================== */

export const metadata: Metadata = {
  title: {
    default:
      "Smixdev | Fullstack Web Development",

    template:
      "%s | Smixdev",
  },

  description:
    "Smixdev entwickelt moderne, responsive und performante Websites und Webanwendungen mit Fokus auf klare Gestaltung, saubere Entwicklung und zuverlässige Nutzererlebnisse.",

  applicationName:
    "Smixdev",

  creator:
    "Smixdev",

  publisher:
    "Smixdev",

  keywords: [
    "Smixdev",
    "Fullstack Web Developer",
    "Webentwicklung",
    "Webdesign",
    "Next.js",
    "React",
    "TypeScript",
    "Webanwendungen",
    "Responsive Webdesign",
  ],


  /* ========================================================
     SMIXDEV LOGO
  ======================================================== */

  icons: {
    icon: [
      {
        url:
          "/images/logo-smixdev.png",

        type:
          "image/png",
      },
    ],

    shortcut:
      "/images/logo-smixdev.png",

    apple: [
      {
        url:
          "/images/logo-smixdev.png",

        type:
          "image/png",
      },
    ],
  },


  /* ========================================================
     ROBOTS
  ======================================================== */

  robots: {
    index:
      true,

    follow:
      true,

    googleBot: {
      index:
        true,

      follow:
        true,

      "max-image-preview":
        "large",

      "max-snippet":
        -1,

      "max-video-preview":
        -1,
    },
  },


  /* ========================================================
     OPEN GRAPH
  ======================================================== */

  openGraph: {
    type:
      "website",

    locale:
      "de_DE",

    siteName:
      "Smixdev",

    title:
      "Smixdev | Fullstack Web Development",

    description:
      "Moderne Websites und Webanwendungen mit Fokus auf Performance, Responsive Design und saubere Entwicklung.",
  },


  /* ========================================================
     TWITTER / SOCIAL PREVIEW
  ======================================================== */

  twitter: {
    card:
      "summary",

    title:
      "Smixdev | Fullstack Web Development",

    description:
      "Moderne Websites und Webanwendungen mit Fokus auf Performance, Responsive Design und saubere Entwicklung.",
  },


  /* ========================================================
     BROWSER DETECTION
  ======================================================== */

  formatDetection: {
    telephone:
      false,

    email:
      false,

    address:
      false,
  },
};


/* ==========================================================
   ROOT LAYOUT
========================================================== */

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;


export default function RootLayout({
  children,
}: RootLayoutProps) {
  const fontVariables = {
    "--font-heading":
      manrope.style.fontFamily,

    "--font-body":
      inter.style.fontFamily,
  } as CSSProperties;


  return (
    <html
      lang="de"
      style={fontVariables}
    >
      <body
        className={inter.className}
      >
        {children}
      </body>
    </html>
  );
}