"use client";

import { motion } from "framer-motion";

const DOTS = [
  { x: "8%", y: "22%", s: 1.2, d: 0 },
  { x: "18%", y: "68%", s: 0.8, d: 1.2 },
  { x: "42%", y: "18%", s: 1, d: 0.4 },
  { x: "55%", y: "72%", s: 0.6, d: 2 },
  { x: "78%", y: "30%", s: 0.9, d: 0.8 },
  { x: "88%", y: "55%", s: 0.7, d: 1.6 },
  { x: "30%", y: "40%", s: 0.5, d: 2.4 },
  { x: "65%", y: "12%", s: 0.55, d: 1 },
];

export function HeroParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {DOTS.map((d, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white/30"
          style={{ left: d.x, top: d.y, scale: d.s }}
          animate={{ opacity: [0.15, 0.55, 0.15], y: [0, -12, 0] }}
          transition={{
            duration: 5 + (i % 3),
            repeat: Infinity,
            ease: "easeInOut",
            delay: d.d,
          }}
        />
      ))}
    </div>
  );
}
