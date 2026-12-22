"use client";

import { useEffect, useRef } from "react";
import "./hero-background.css";

export function HeroBackground() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = scene.current!;
    const hero = layer.parentElement!;
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    function reset() {
      cancelAnimationFrame(frame);
      layer.style.removeProperty("--pointer-x");
      layer.style.removeProperty("--pointer-y");
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = layer.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        layer.style.setProperty("--pointer-x", x * 48 + "px");
        layer.style.setProperty("--pointer-y", y * 36 + "px");
      });
    }

    function listen() {
      reset();
      if (enabled.matches) hero.addEventListener("pointermove", move, { passive: true });
      else hero.removeEventListener("pointermove", move);
    }

    listen();
    hero.addEventListener("pointerleave", reset);
    enabled.addEventListener("change", listen);
    return () => {
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      enabled.removeEventListener("change", listen);
    };
  }, []);

  return (
    <div className="hero-background" aria-hidden="true" ref={scene}>
      <span className="capsule west" />
      <span className="capsule north" />
      <span className="capsule east" />
      <span className="capsule southwest" />
      <span className="capsule southeast" />
    </div>
  );
}
