"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, Terminal } from "lucide-react";
import { codeExamples, profile } from "@/content/portfolio";
import "./code-demo.css";

const mediaQuery = "(prefers-reduced-motion: reduce)";
function listenForMotionPreference(update: () => void) {
  const media = window.matchMedia(mediaQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

const scripts = codeExamples.map(({ file, command, lines, output }) => {
  const read = "cat " + file;
  // Type shell commands character by character. Reveal their output a line at a time.
  const runStart = read.length + lines.length;
  const end = runStart + command.length + 1;
  return { read, command, lines, output, runStart, end };
});

function SourceLine({ text }: { text: string }) {
  if (text.startsWith("#!")) return <span className="code-comment">{text}</span>;
  const tokens = text.split(/(\$?"[^"]*"|'[^']*'|#include|\b(?:using|var|int|void|for|in|do|done|def|return|printf|print|std|Console)\b|\b\d+(?:\.\d+)?\b)/g);
  return tokens.map((token, i) => {
    if (i % 2 === 0) return token;
    const color = /^[$"']/.test(token) ? "string" : /^\d/.test(token) ? "number" : "keyword";
    return <span key={i} className={"code-" + color}>{token}</span>;
  });
}

export function CodeDemo() {
  const reduced = useSyncExternalStore(listenForMotionPreference,
    () => window.matchMedia(mediaQuery).matches, () => true);
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [{ index, step }, setFrame] = useState({ index: 0, step: scripts[0].read.length + 2 });
  const script = scripts[index];
  const { read, command, lines, output, runStart, end } = script;
  const position = reduced ? end : step;

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || reduced) return;
    const finished = step === end;
    const reading = step >= read.length && step < runStart;
    const delay = finished ? 4200 : reading || step === end - 1 ? 320 : 55;
    const timer = window.setTimeout(() => {
      setFrame(finished
        ? { index: (index + 1) % scripts.length, step: 0 }
        : { index, step: step + 1 });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [visible, paused, reduced, index, step, end, read.length, runStart]);

  const caret = <span className="code-caret" />;
  return (
    <section ref={root} className="code-demo" aria-label="Coding demo">
      <div className="code-toolbar">
        <Terminal aria-hidden="true" size={19} />
        <span>{profile.name.split(" ")[0].toLowerCase()}<span className="code-host">@portfolio</span>:~</span>
        <span className="demo-label">Code demo</span>
        {!reduced && (
          <button type="button" className="icon-button" aria-label={paused ? "Resume coding demo" : "Pause coding demo"}
            onClick={() => setPaused(!paused)}>
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        )}
      </div>

      <div className="code-body" aria-hidden="true" data-playing={!paused && !reduced}>
        <div className="command">whoami</div>
        <div className="reply">{profile.name}</div>
        <div className="code-achievement">{profile.achievement}</div>
        <div className="code-script">
          <div className="command separated">
            {read.slice(0, position)}{position < read.length && caret}
          </div>
          {lines.slice(0, Math.max(0, position - read.length)).map((line, i) => (
            <div className="source-line" key={i}><SourceLine text={line} /></div>
          ))}
          {position >= runStart && (
            <div className="command separated">
              {command.slice(0, position - runStart)}{position < end && caret}
            </div>
          )}
          {position === end && <div className="reply">{output}{caret}</div>}
        </div>
      </div>
      <pre className="sr-only"><code>{[read, ...lines, command, output].join("\n")}</code></pre>

      <div className="code-languages" role="group" aria-label="Example language">
        {codeExamples.map(({ language }, i) => (
          <button type="button" key={language} aria-pressed={index === i}
            onClick={() => setFrame({ index: i, step: paused || reduced ? scripts[i].end : 0 })}>
            {language}
          </button>
        ))}
      </div>
    </section>
  );
}
