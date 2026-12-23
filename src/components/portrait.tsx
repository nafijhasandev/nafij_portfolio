"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Particle = { x: number; y: number; homeX: number; homeY: number; vx: number; vy: number; color: string; moving: boolean };

export function Portrait({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frame = container.current!;
    const canvas = surface.current!;
    const photo = frame.querySelector("img")!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let pointer: { x: number; y: number } | null = null;
    let animation = 0;
    let visible = false;
    let introduced = false;
    let previousTime = 0;
    let quietFrames = 0;
    const spacing = 3;

    function stop() {
      cancelAnimationFrame(animation);
      animation = 0;
      previousTime = 0;
      pointer = null;
      frame.removeAttribute("data-particles");
    }

    function prepare() {
      if (!enabled.matches || !photo.complete || !photo.naturalWidth) return false;
      const bounds = frame.getBoundingClientRect();
      const w = Math.round(bounds.width);
      const h = Math.round(bounds.height);
      if (w === width && h === height && particles.length) return true;
      if (!w || !h) return false;
      const sampler = document.createElement("canvas");
      sampler.width = w;
      sampler.height = h;
      const sample = sampler.getContext("2d", { willReadFrequently: true });
      if (!sample) return false;
      // Sample the original photograph. The real image returns once motion settles.
      try {
        sample.drawImage(photo, 0, 0, w, h);
        const pixels = sample.getImageData(0, 0, w, h).data;
        particles = [];
        for (let y = 0; y < h; y += spacing) {
          for (let x = 0; x < w; x += spacing) {
            const index = (Math.min(y + 1, h - 1) * w + Math.min(x + 1, w - 1)) * 4;
            particles.push({ x, y, homeX: x, homeY: y, vx: 0, vy: 0, moving: false,
              color: `rgb(${pixels[index]} ${pixels[index + 1]} ${pixels[index + 2]})` });
          }
        }
      } catch {
        return false;
      }
      width = w;
      height = h;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      return true;
    }

    function draw(time: number) {
      animation = 0;
      if (!visible || !enabled.matches || document.hidden) { stop(); return; }
      const dt = previousTime ? Math.min((time - previousTime) / 16.667, 2) : 1;
      previousTime = time;
      context!.drawImage(photo, 0, 0, width, height);
      let unsettled = false;
      for (const p of particles) {
        if (pointer) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 66) {
            const force = (1 - distance / 66) * 3.5 * dt;
            p.vx += (distance ? dx / distance : 1) * force;
            p.vy += (distance ? dy / distance : 0) * force;
          }
        }
        p.vx = (p.vx + (p.homeX - p.x) * .055 * dt) * Math.pow(.78, dt);
        p.vy = (p.vy + (p.homeY - p.y) * .055 * dt) * Math.pow(.78, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.moving = Math.abs(p.x - p.homeX) + Math.abs(p.y - p.homeY) + Math.abs(p.vx) + Math.abs(p.vy) > .25;
        if (p.moving) {
          unsettled = true;
          context!.clearRect(p.homeX, p.homeY, spacing, spacing);
        }
      }
      // Erase displaced samples before drawing them so they never erase each other.
      // Pixels outside the effect retain the full detail of the source image.
      for (const p of particles) {
        if (!p.moving) continue;
        context!.fillStyle = p.color;
        context!.fillRect(p.x, p.y, spacing, spacing);
      }
      quietFrames = unsettled ? 0 : quietFrames + 1;
      if (!pointer && quietFrames > 4) { stop(); return; }
      frame.setAttribute("data-particles", "");
      animation = requestAnimationFrame(draw);
    }

    function start() {
      if (!animation) { previousTime = 0; quietFrames = 0; animation = requestAnimationFrame(draw); }
    }

    function introduce() {
      if (!visible || introduced || !prepare() || document.hidden) return;
      introduced = true;
      for (const p of particles) {
        const angle = Math.random() * Math.PI * 2;
        const offset = 18 + Math.random() * 70;
        p.x = p.homeX + Math.cos(angle) * offset;
        p.y = p.homeY + Math.sin(angle) * offset;
      }
      start();
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !enabled.matches || !visible || !prepare()) return;
      const bounds = frame.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      start();
    }
    function leave() { pointer = null; }
    function reset() { stop(); particles = []; }
    function visibility() { if (document.hidden) stop(); else introduce(); }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) introduce(); else stop();
    }, { threshold: .2 });
    const resize = new ResizeObserver(() => {
      const bounds = frame.getBoundingClientRect();
      if (Math.round(bounds.width) !== width || Math.round(bounds.height) !== height) reset();
    });
    observer.observe(frame);
    resize.observe(frame);
    photo.addEventListener("load", introduce);
    frame.addEventListener("pointermove", move, { passive: true });
    frame.addEventListener("pointerleave", leave);
    enabled.addEventListener("change", reset);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      stop();
      observer.disconnect();
      resize.disconnect();
      photo.removeEventListener("load", introduce);
      frame.removeEventListener("pointermove", move);
      frame.removeEventListener("pointerleave", leave);
      enabled.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  return <div ref={container} className="about-portrait-frame">
    {children}
    <canvas ref={surface} className="portrait-particles" aria-hidden="true" />
  </div>;
}
