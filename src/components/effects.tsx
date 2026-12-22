"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useAnimate } from "motion/react-mini";
import { createInk } from "./cursor-ink";

const reduced = "(prefers-reduced-motion: reduce)";

export function Reveal({ children, className, delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  useEffect(() => {
    const element = scope.current;
    const preference = window.matchMedia(reduced);
    if (preference.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!preference.matches) {
        animate(element, { opacity: [0.4, 1], transform: ["translateY(18px)", "translateY(0)"] },
          { delay, duration: 0.48, ease: "easeOut" });
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [animate, delay, scope]);
  return <div ref={scope} className={className}>{children}</div>;
}

export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = glow.current!;
    const surface = canvas.current!;
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let ink: ReturnType<typeof createInk> | undefined;

    function leave() {
      element.style.opacity = "0";
      ink?.leave();
    }
    function reset() {
      leave();
      ink?.dispose();
      ink = undefined;
    }
    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      if (ink === undefined) ink = createInk(surface);
      if (ink) {
        ink.move(event);
        return;
      }
      element.style.setProperty("--ink-hue", (event.timeStamp % 2400) * .15 + "deg");
      element.style.opacity = "1";
      element.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("resize", reset);
    enabled.addEventListener("change", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", reset);
      window.removeEventListener("resize", reset);
      enabled.removeEventListener("change", reset);
      reset();
    };
  }, []);
  return (
    <>
      <div ref={glow} className="cursor-glow" aria-hidden="true" />
      <canvas ref={canvas} className="cursor-ink" aria-hidden="true" />
    </>
  );
}
