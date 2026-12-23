import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Brand, Socials } from "@/components/identity";
import { CursorGlow } from "@/components/effects";
import { profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { sitePath } from "@/lib/site-path";

export const metadata = pageMetadata();

const initTheme = `try {
  if (localStorage.getItem('nafij-theme') === 'light') document.documentElement.dataset.theme = 'light'
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
        <link rel="sitemap" type="application/xml" href={sitePath("/sitemap.xml")} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Person", name: profile.name, alternateName: ["nafijhasan", "nafijhasandev"],
              url: "https://nafijhasandev.github.io/nafij_portfolio/",
              jobTitle: "Software Engineer", sameAs: [profile.github, profile.linkedin] },
            { "@type": "WebSite", name: "Nafij Hasan Portfolio",
              alternateName: ["nafij_portfolio", "nafijhasandev", "nafijhasan"],
              url: "https://nafijhasandev.github.io/nafij_portfolio/" },
          ],
        }).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <footer>
          <div className="wrap flex flex-wrap items-center justify-between gap-6">
            <div>
              <Brand />
              <p className="mt-2 text-sm">© {new Date().getFullYear()} {profile.name} · {profile.role}</p>
            </div>
            <Socials />
          </div>
        </footer>
        <CursorGlow />
      </body>
    </html>
  );
}
