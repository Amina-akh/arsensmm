"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type GrowthChartProps = {
  className?: string;
  label?: string;
};

/** Динамика охватов: плавная отрисовка линии, акцент на росте */
export function GrowthChart({ className, label }: GrowthChartProps) {
  const uid = useId().replace(/:/g, "");
  const lineGrad = `lg-${uid}`;
  const areaGrad = `ag-${uid}`;
  const glow = `glow-${uid}`;
  const w = 320;
  const h = 96;
  const pad = 14;
  const d =
    `M ${pad} ${h - pad * 1.15} L 54 ${h - pad * 1.75} L 94 ${h - pad * 2.35} L 134 ${h - pad * 2.85} L 174 ${h - pad * 3.75} L 214 ${h - pad * 4.35} L 254 ${h - pad * 5.05} L ${w - pad} ${pad * 1.35}`;
  const area = `${d} L ${w - pad} ${h - pad} L ${pad} ${h - pad} Z`;
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLen, setPathLen] = useState(400);

  useLayoutEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const len = el.getTotalLength();
    if (len > 0) setPathLen(len);
  }, []);

  return (
    <div className={className}>
      {label ? (
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
            {label}
          </p>
          <span className="font-price text-[10px] font-medium tabular-nums text-cyan-400/90">
            рост
          </span>
        </div>
      ) : null}
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full max-w-full overflow-visible"
        role="img"
        aria-hidden
      >
        <defs>
          <linearGradient id={lineGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
          <linearGradient id={areaGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(34, 211, 238)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="rgb(14, 165, 233)" stopOpacity="0" />
          </linearGradient>
          <filter id={glow} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[0, 1, 2, 3].map((g) => (
          <line
            key={g}
            x1={pad}
            y1={pad + g * ((h - pad * 2) / 3)}
            x2={w - pad}
            y2={pad + g * ((h - pad * 2) / 3)}
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="1"
          />
        ))}
        <motion.path
          d={area}
          fill={`url(#${areaGrad})`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        />
        <motion.path
          ref={pathRef}
          d={d}
          fill="none"
          stroke={`url(#${lineGrad})`}
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${glow})`}
          strokeDasharray={pathLen}
          initial={{ strokeDashoffset: pathLen }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx={w - pad}
          cy={pad * 1.35}
          r="4"
          fill="#22d3ee"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 0.35 }}
          style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.7))" }}
        />
      </svg>
    </div>
  );
}
