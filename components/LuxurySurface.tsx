"use client";

import type { ReactNode } from "react";

type LuxurySurfaceProps = {
  children: ReactNode;
  className?: string;
};

/** Стабильная карточка: без tilt и смещений, только лёгкое свечение по hover (см. globals.css) */
export function LuxurySurface({ children, className = "" }: LuxurySurfaceProps) {
  return <div className={`luxury-surface group ${className}`}>{children}</div>;
}
