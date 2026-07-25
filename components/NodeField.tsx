"use client";

import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
};

type Pulse = {
  from: number;
  to: number;
  t: number;
  speed: number;
};

const LINK_DISTANCE = 168;
const POINTER_RADIUS = 190;

/**
 * Red de nodos animada: es el motivo de la marca (nodos conectados) hecho
 * fondo vivo del hero. Reacciona al cursor y se detiene fuera de pantalla.
 */
export default function NodeField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let frame = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(
        Math.min(52, Math.max(18, (width * height) / 17000))
      );
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 1.2,
        accent: i % 7 === 0,
      }));
      pulses = [];
    };

    const spawnPulse = () => {
      if (nodes.length < 2 || pulses.length > 3) return;
      const from = Math.floor(Math.random() * nodes.length);
      let best = -1;
      let bestDist = LINK_DISTANCE;
      nodes.forEach((node, i) => {
        if (i === from) return;
        const d = Math.hypot(node.x - nodes[from].x, node.y - nodes[from].y);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (best === -1) return;
      pulses.push({ from, to: best, t: 0, speed: 0.012 + Math.random() * 0.012 });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > LINK_DISTANCE) continue;
          const strength = 1 - dist / LINK_DISTANCE;
          const nearPointer =
            Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y) <
            POINTER_RADIUS;
          ctx.strokeStyle = nearPointer
            ? `rgba(220, 38, 38, ${0.06 + strength * 0.34})`
            : `rgba(30, 41, 59, ${0.04 + strength * 0.14})`;
          ctx.lineWidth = nearPointer ? 1.1 : 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      pulses.forEach((pulse) => {
        const a = nodes[pulse.from];
        const b = nodes[pulse.to];
        if (!a || !b) return;
        const x = a.x + (b.x - a.x) * pulse.t;
        const y = a.y + (b.y - a.y) * pulse.t;
        const fade = Math.sin(pulse.t * Math.PI);
        ctx.fillStyle = `rgba(220, 38, 38, ${0.75 * fade})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      });

      nodes.forEach((node) => {
        const near = Math.hypot(node.x - pointer.x, node.y - pointer.y) < POINTER_RADIUS;
        ctx.fillStyle = node.accent
          ? `rgba(220, 38, 38, ${near ? 0.85 : 0.6})`
          : `rgba(30, 41, 59, ${near ? 0.5 : 0.3})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + (near ? 0.6 : 0), 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const step = () => {
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      });

      pulses = pulses.filter((pulse) => {
        pulse.t += pulse.speed;
        return pulse.t < 1;
      });

      if (Math.random() < 0.02) spawnPulse();

      draw();
      frame = window.requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    build();

    if (reduced) {
      draw();
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      const next = entry.isIntersecting;
      if (next === visible) return;
      visible = next;
      if (visible) {
        frame = window.requestAnimationFrame(step);
      } else {
        window.cancelAnimationFrame(frame);
      }
    });
    observer.observe(canvas);

    const onResize = () => build();

    frame = window.requestAnimationFrame(step);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
