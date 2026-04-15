"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { NAV, TELEGRAM_URL } from "@/lib/site";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled ? "rgba(10, 12, 18, 0.78)" : "rgba(10, 12, 18, 0)",
        borderColor: scrolled ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)",
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent backdrop-blur-xl"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <a
          href="#top"
          className="font-display shrink-0 text-sm font-semibold tracking-tight text-white sm:text-base"
        >
          Арсен<span className="text-cyan-400">.</span>SMM
        </a>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-6 md:flex md:gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <nav className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1 [-ms-overflow-style:none] [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:opacity-95 sm:px-4 sm:text-sm"
        >
          <span className="sm:hidden">TG</span>
          <span className="hidden sm:inline">Telegram</span>
        </a>
      </div>
    </motion.header>
  );
}
