import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Brand, Socials } from "@/components/identity";
import { CursorGlow } from "@/components/effects";
import { profile } from "@/content/portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata();

const initTheme = `try {
  if (localStorage.getItem('nafij-theme') === 'light') document.documentElement.dataset.theme = 'light'
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head><script dangerouslySetInnerHTML={{ __html: initTheme }} /></head>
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
