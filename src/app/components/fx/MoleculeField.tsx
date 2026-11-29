"use client";

import { useEffect, useRef } from "react";

type Tone = "dark" | "light";

interface MoleculeFieldProps {
  tone?: Tone;
  /** Number of hexagonal molecules (auto-scaled by width when omitted) */
  density?: number;
  className?: string;
}

type Molecule = {
  x: number;
  y: number;
  r: number;
  rot: number;
  vr: number;
  vx: number;
  vy: number;
  depth: number;
  /** which vertices carry a side chain */
  arms: number[];
  /** fused second ring direction (-1 = none) */
  fused: number;
};

const palette = {
  dark: {
    bond: "rgba(250, 209, 195, 0.16)",
    link: "rgba(233, 90, 37, 0.10)",
    atom: "rgba(233, 90, 37, 0.85)",
    atomSoft: "rgba(250, 209, 195, 0.55)",
  },
  light: {
    bond: "rgba(76, 41, 47, 0.12)",
    link: "rgba(233, 90, 37, 0.10)",
    atom: "rgba(233, 90, 37, 0.75)",
    atomSoft: "rgba(76, 41, 47, 0.35)",
  },
};

/**
 * Slow-drifting hexagonal molecule network drawn on a canvas.
 * Inspired by the molecular hero backgrounds used across clinical-research sites,
 * recoloured to Seveillar's maroon / orange palette.
 */
export default function MoleculeField({ tone = "dark", density, className = "" }: MoleculeFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = palette[tone];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let molecules: Molecule[] = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const build = () => {
      const count = density ?? Math.max(7, Math.round((width * height) / 70000));
      molecules = Array.from({ length: count }, () => {
        const depth = rand(0.45, 1);
        const arms = [0, 1, 2, 3, 4, 5].filter(() => Math.random() > 0.55);
        return {
          x: rand(0, width),
          y: rand(0, height),
          r: rand(16, 34) * depth,
          rot: rand(0, Math.PI),
          vr: rand(-0.0012, 0.0012),
          vx: rand(-0.08, 0.08) * depth,
          vy: rand(-0.06, 0.06) * depth,
          depth,
          arms,
          fused: Math.random() > 0.6 ? Math.floor(rand(0, 6)) : -1,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const hexPoints = (cx: number, cy: number, r: number, rot: number) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = rot + (Math.PI / 3) * i;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
      });

    const drawRing = (pts: ReadonlyArray<readonly [number, number]>, m: Molecule, inner: boolean) => {
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.stroke();
      if (inner) {
        // alternating double bonds, aromatic style
        ctx.save();
        ctx.globalAlpha *= 0.7;
        for (let i = 0; i < 6; i += 2) {
          const [ax, ay] = pts[i];
          const [bx, by] = pts[(i + 1) % 6];
          const cx = (ax + bx) / 2;
          const cy = (ay + by) / 2;
          const mx = m.x + (cx - m.x) * 0.78;
          const my = m.y + (cy - m.y) * 0.78;
          const dx = (bx - ax) * 0.3;
          const dy = (by - ay) * 0.3;
          ctx.beginPath();
          ctx.moveTo(mx - dx, my - dy);
          ctx.lineTo(mx + dx, my + dy);
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      // links between nearby molecules (plexus)
      ctx.lineWidth = 1;
      for (let i = 0; i < molecules.length; i++) {
        for (let j = i + 1; j < molecules.length; j++) {
          const a = molecules[i];
          const b = molecules[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 230) {
            ctx.strokeStyle = colors.link;
            ctx.globalAlpha = 1 - d / 230;
            ctx.beginPath();
            ctx.moveTo(a.x + pointer.x * a.depth, a.y + pointer.y * a.depth);
            ctx.lineTo(b.x + pointer.x * b.depth, b.y + pointer.y * b.depth);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      for (const m of molecules) {
        if (!reduce) {
          m.x += m.vx;
          m.y += m.vy;
          m.rot += m.vr;
          const pad = 80;
          if (m.x < -pad) m.x = width + pad;
          if (m.x > width + pad) m.x = -pad;
          if (m.y < -pad) m.y = height + pad;
          if (m.y > height + pad) m.y = -pad;
        }
        const ox = pointer.x * m.depth;
        const oy = pointer.y * m.depth;
        const cx = m.x + ox;
        const cy = m.y + oy;
        const pts = hexPoints(cx, cy, m.r, m.rot);

        ctx.strokeStyle = colors.bond;
        ctx.lineWidth = 1.2 * m.depth + 0.3;
        ctx.globalAlpha = 0.5 + m.depth * 0.5;
        drawRing(pts, { ...m, x: cx, y: cy }, true);

        if (m.fused >= 0) {
          const a = m.rot + (Math.PI / 3) * m.fused + Math.PI / 6;
          const d = m.r * Math.sqrt(3);
          const fx = cx + d * Math.cos(a);
          const fy = cy + d * Math.sin(a);
          drawRing(hexPoints(fx, fy, m.r, m.rot), { ...m, x: fx, y: fy }, false);
        }

        // side chains + atoms
        for (const i of m.arms) {
          const [px, py] = pts[i];
          const ang = Math.atan2(py - cy, px - cx);
          const ex = px + Math.cos(ang) * m.r * 0.85;
          const ey = py + Math.sin(ang) * m.r * 0.85;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          ctx.fillStyle = i % 2 ? colors.atom : colors.atomSoft;
          ctx.beginPath();
          ctx.arc(ex, ey, 2.4 * m.depth + 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
        // vertex atoms
        ctx.fillStyle = colors.atomSoft;
        pts.forEach(([px, py], i) => {
          if (i % 2 === 0) {
            ctx.beginPath();
            ctx.arc(px, py, 1.6 * m.depth + 0.4, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * -24;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * -24;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });

    if (reduce) draw();
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [tone, density]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
