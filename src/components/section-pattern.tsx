"use client";

import { useEffect, useRef } from "react";
import "./section-pattern.css";

export function SectionPattern({ kind }: { kind: "grid" | "dots" }) {
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = backdrop.current!;
    const section = layer.parentElement!;
    const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    function clear() {
      cancelAnimationFrame(frame);
      layer.removeAttribute("data-lit");
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = layer.getBoundingClientRect();
        layer.style.setProperty("--x", event.clientX - bounds.left + "px");
        layer.style.setProperty("--y", event.clientY - bounds.top + "px");
        layer.setAttribute("data-lit", "");
      });
    }

    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", clear);
    enabled.addEventListener("change", clear);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", clear);
      enabled.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return <div ref={backdrop} className={"section-pattern pattern-" + kind} aria-hidden="true" />;
}
