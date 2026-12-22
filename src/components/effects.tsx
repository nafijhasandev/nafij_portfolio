"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useAnimate } from "motion/react-mini";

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
  useEffect(() => {
    const element = glow.current!;
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    function clear() { element.style.opacity = "0"; }
    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return clear();
      element.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      element.style.opacity = "1";
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", clear);
    enabled.addEventListener("change", clear);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", clear);
      enabled.removeEventListener("change", clear);
    };
  }, []);
  return <div ref={glow} aria-hidden="true" className="cursor-glow" />;
}
