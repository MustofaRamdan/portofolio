import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mustofaramdan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mustofa Ramdan — Back-End & Full-Stack Web Developer",
  description:
    "Portofolio pribadi Mustofa Ramdan. Mahasiswa Sistem dan Teknologi Informasi UNJ yang fokus membangun RESTful API, arsitektur sistem yang skalabel, dan aplikasi web modern.",
  keywords: [
    "Mustofa Ramdan",
    "Back-End Developer",
    "Full-Stack Web Developer",
    "Laravel",
    "Next.js",
    "Go",
    "PUSTIKOM UNJ",
    "Portfolio",
  ],
  authors: [{ name: "Mustofa Ramdan" }],
  openGraph: {
    title: "Mustofa Ramdan — Back-End & Full-Stack Web Developer",
    description:
      "Back-End & Full-Stack Web Developer. Fokus pada RESTful API, arsitektur sistem skalabel, dan aplikasi web modern.",
    url: siteUrl,
    siteName: "mustofa.dev",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mustofa Ramdan — Back-End & Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mustofa Ramdan — Back-End & Full-Stack Web Developer",
    description:
      "Back-End & Full-Stack Web Developer. Fokus pada RESTful API, arsitektur sistem skalabel, dan aplikasi web modern.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-text flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-cta-bg focus:text-cta-text focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:rounded"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
