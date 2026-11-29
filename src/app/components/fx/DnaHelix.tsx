"use client";

import { useEffect, useRef } from "react";

interface DnaHelixProps {
  orientation?: "vertical" | "horizontal";
  /** base pairs drawn along the axis */
  pairs?: number;
  /** speed multiplier */
  speed?: number;
  tone?: "dark" | "light";
  className?: string;
}

/**
 * A softly rotating 3D DNA double helix rendered on canvas.
 * Depth is faked with size + opacity so strands pass in front of / behind each other.
 */
export default function DnaHelix({
  orientation = "vertical",
  pairs = 26,
  speed = 1,
  tone = "dark",
  className = "",
}: DnaHelixProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let t = 0;

    const front = tone === "dark" ? [233, 90, 37] : [233, 90, 37];
    const back = tone === "dark" ? [250, 209, 195] : [76, 41, 47];
    const rung = tone === "dark" ? "250, 209, 195" : "76, 41, 47";

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const mix = (a: number[], b: number[], k: number, alpha: number) =>
      `rgba(${Math.round(a[0] + (b[0] - a[0]) * k)}, ${Math.round(a[1] + (b[1] - a[1]) * k)}, ${Math.round(
        a[2] + (b[2] - a[2]) * k
      )}, ${alpha})`;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const vertical = orientation === "vertical";
      const length = vertical ? h : w;
      const across = vertical ? w : h;
      const amp = Math.min(across * 0.32, 120);
      const step = length / (pairs + 1);

      type Node = { a: number; b: number; z: number; strand: 0 | 1; i: number };
      const nodes: Node[] = [];
      const rungs: { p: number; s1: number; s2: number; z1: number; z2: number }[] = [];

      for (let i = 0; i < pairs; i++) {
        const p = step * (i + 1);
        const phase = i * 0.42 + t;
        const s1 = Math.sin(phase) * amp;
        const s2 = Math.sin(phase + Math.PI) * amp;
        const z1 = Math.cos(phase);
        const z2 = Math.cos(phase + Math.PI);
        nodes.push({ a: p, b: s1, z: z1, strand: 0, i }, { a: p, b: s2, z: z2, strand: 1, i });
        rungs.push({ p, s1, s2, z1, z2 });
      }

      const c = across / 2;
      const pos = (along: number, off: number) => (vertical ? [c + off, along] : [along, c + off]);

      // backbone curves (behind first)
      for (const strand of [0, 1] as const) {
        ctx.beginPath();
        for (let k = 0; k <= 120; k++) {
          const along = (length * k) / 120;
          const i = along / step - 1;
          const phase = i * 0.42 + t + (strand ? Math.PI : 0);
          const [x, y] = pos(along, Math.sin(phase) * amp);
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = strand ? `rgba(${back.join(",")}, 0.22)` : `rgba(${front.join(",")}, 0.28)`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // rungs
      for (const r of rungs) {
        const [x1, y1] = pos(r.p, r.s1);
        const [x2, y2] = pos(r.p, r.s2);
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        const a1 = 0.15 + ((r.z1 + 1) / 2) * 0.45;
        const a2 = 0.15 + ((r.z2 + 1) / 2) * 0.45;
        g.addColorStop(0, `rgba(${rung}, ${a1})`);
        g.addColorStop(0.5, `rgba(233, 90, 37, ${(a1 + a2) / 2})`);
        g.addColorStop(1, `rgba(${rung}, ${a2})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // atoms, sorted back-to-front
      nodes.sort((n1, n2) => n1.z - n2.z);
      for (const n of nodes) {
        const depth = (n.z + 1) / 2; // 0 back -> 1 front
        const [x, y] = pos(n.a, n.b);
        const radius = 2.5 + depth * 5.5;
        if (depth > 0.75) {
          const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.2);
          glow.addColorStop(0, `rgba(233, 90, 37, ${0.35 * depth})`);
          glow.addColorStop(1, "rgba(233, 90, 37, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, radius * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = mix(back, front, depth, 0.35 + depth * 0.65);
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        if (depth > 0.55) {
          ctx.fillStyle = `rgba(255,255,255,${(depth - 0.55) * 1.1})`;
          ctx.beginPath();
          ctx.arc(x - radius * 0.3, y - radius * 0.3, radius * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = () => {
      if (visible) {
        t += 0.012 * speed;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [orientation, pairs, speed, tone]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none h-full w-full ${className}`} />;
}
