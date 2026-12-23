"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, Terminal } from "lucide-react";
import { aboutTitles as titles, processSteps } from "@/content/portfolio";

export function AboutTitles() {
  const output = useRef<HTMLSpanElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const text = output.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let timer: number;
    let visible = false;
    let index = 0;
    let length = 0;
    let deleting = false;

    function type() {
      const title = titles[index];
      length += deleting ? -1 : 1;
      text.textContent = title.slice(0, length);
      let delay = deleting ? 24 : 52;
      if (length === title.length) {
        deleting = true;
        delay = 3000;
      } else if (!length) {
        deleting = false;
        index = (index + 1) % titles.length;
        delay = 220;
      }
      timer = window.setTimeout(type, delay);
    }

    function restart() {
      window.clearTimeout(timer);
      if (!motion.matches || !visible || document.hidden) return;
      index = length = 0;
      deleting = false;
      type();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(text);
    motion.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", restart);
    };
  }, [paused]);

  const label = paused ? "Resume typing titles" : "Pause typing and show all titles";
  return (
    <div className="achievement" data-paused={paused}>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={label} title={label}>
        {paused ? <Play size={18} /> : <><Terminal size={20} /><Pause size={17} /></>}
      </button>
      <div className="about-titles">
        {titles.map(title => <span key={title}>{title}</span>)}
        <span className="typed-title" ref={output} aria-hidden="true">{titles[0]}</span>
      </div>
    </div>
  );
}

export function ProcessTicker({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = viewport.current!;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-visible", entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const steps = processSteps.map(({ title, body }) => (
    <li key={title}><strong>{title}</strong> <span>{body}</span></li>
  ));

  return (
    <div className="process">
      <div className="flex items-center justify-between gap-4">
        <h3>How I Work</h3>
        {children}
      </div>
      <div className="process-window" ref={viewport}>
        <div className="process-track">
          <ol>{steps}</ol>
          <ol aria-hidden="true">{steps}</ol>
        </div>
      </div>
    </div>
  );
}
