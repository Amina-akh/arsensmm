"use client";

import { useRef, useCallback, type ComponentType, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Иконка с «3D»: лёгкий наклон, scale, синий glow (SVG lucide) */
export function PremiumIcon3D({
  Icon,
  className = "",
}: {
  Icon: ComponentType<IconProps>;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointer = useCallback((e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ix", `${py * -12}deg`);
    el.style.setProperty("--iy", `${px * 14}deg`);
    el.style.setProperty("--gz", `${50 + px * 30}%`);
    el.style.setProperty("--gw", `${50 + py * 30}%`);
  }, []);

  const leave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ix", "0deg");
    el.style.setProperty("--iy", "0deg");
    el.style.setProperty("--gz", "50%");
    el.style.setProperty("--gw", "50%");
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={onPointer}
      onPointerLeave={leave}
      onPointerCancel={leave}
      className={`premium-icon-3d relative flex h-[76px] w-[76px] items-center justify-center ${className}`}
      style={
        {
          "--ix": "0deg",
          "--iy": "0deg",
          "--gz": "50%",
          "--gw": "50%",
        } as React.CSSProperties
      }
    >
      <div className="premium-icon-3d__face flex h-full w-full items-center justify-center rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/18 via-blue-900/20 to-transparent text-cyan-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <Icon className="h-9 w-9" strokeWidth={1.05} aria-hidden />
      </div>
    </div>
  );
}
