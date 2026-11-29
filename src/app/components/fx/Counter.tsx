"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Counts a stat like "35,000", "1,200+" or "600+" up from zero when it scrolls into view.
 * Values that are not a plain number (e.g. "24/7") are revealed as-is.
 */
export default function Counter({ value, duration = 1.8, className = "" }: { value: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^([^\d]*)([\d,]+)([^\d]*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : NaN;
  const useComma = match ? match[2].includes(",") : false;
  const [display, setDisplay] = useState(match ? `${match[1]}0${match[3]}` : value);

  useEffect(() => {
    if (!inView || !match || Number.isNaN(target)) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        const n = Math.round(v);
        setDisplay(`${match[1]}${useComma ? n.toLocaleString("en-US") : n}${match[3]}`);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
