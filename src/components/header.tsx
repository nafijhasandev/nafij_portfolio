"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { sections } from "@/content/portfolio";
import { Brand } from "./identity";
import "./header.css";

const themeKey = "nafij-theme";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try { localStorage.setItem(themeKey, theme); } catch { /* Session-only theme */ }
}

export function Header() {
  const path = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (path !== "/") return;
    function updateSection() {
      const targets = sections.map((name) => name.toLowerCase());
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      const current = targets.reverse().find((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.33;
      });
      setActive(atEnd ? "contact" : current || "home");
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  const current = path.startsWith("/projects/") ? "projects" : path === "/" ? active : null;
  return (
    <header className="site-header" ref={header}>
      <div className="wrap flex h-full items-center justify-between gap-4"
        onClick={(event) => { if ((event.target as Element).closest("a")) setOpen(false); }}>
        <Brand />
        <div className="header-actions flex items-center gap-3">
          <button className="icon-button theme" onClick={toggleTheme} type="button">
            <span className="light-switch"><Sun size={20} /><span className="sr-only">Switch to light theme</span></span>
            <span className="dark-switch"><Moon size={20} /><span className="sr-only">Switch to dark theme</span></span>
          </button>
          <Link className="talk" href="/#contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <button ref={button} className="icon-button menu" type="button"
            aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary" aria-expanded={open}
            onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="primary" aria-label="Main" data-open={open}>
          {sections.map((name) => {
            const id = name.toLowerCase();
            return <Link key={id} href={"/#" + id} aria-current={current === id ? "location" : undefined}>{name}</Link>;
          })}
        </nav>
      </div>
    </header>
  );
}
