"use client";

import { motion } from "framer-motion";
import { HeroParticles } from "./HeroParticles";
import { LuxurySurface } from "./LuxurySurface";
import { TELEGRAM_URL } from "@/lib/site";

const CARDS = [
  { k: "Фокус", v: "Продажи через контент", sub: "не постинг ради галочки" },
  { k: "Опыт", v: "3+ года", sub: "коммерция и эксперты" },
  { k: "Метрика", v: "Заявки и деньги", sub: "прозрачная логика" },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden>
        <div className="absolute -left-28 top-1/4 h-[320px] w-[320px] rounded-full bg-blue-600/12 blur-[100px]" />
        <div className="absolute -right-32 bottom-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[90px]" />
      </div>
      <HeroParticles />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1.5 text-xs font-medium tracking-wide text-zinc-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.7)]" />
            Москва
          </p>
          <h1 className="font-hero hero-headline text-balance text-[2rem] font-semibold leading-[1.14] text-white sm:text-4xl md:text-5xl lg:text-[3.1rem]">
            Превращаю социальные сети в источник клиентов и продаж
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
            Более трёх лет в коммерческом SMM: стратегия, упаковка и системный рост от охватов до
            заявок и выручки.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#cases"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
            >
              Смотреть кейсы
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-7 text-sm font-medium text-cyan-50 backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
            >
              Telegram
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="grid auto-rows-fr gap-4 sm:grid-cols-3"
        >
          {CARDS.map((card, i) => (
            <LuxurySurface key={i} className="flex h-full min-h-[140px] rounded-2xl sm:min-h-[148px]">
              <div className="glass flex h-full w-full flex-col rounded-[inherit] p-5 ring-1 ring-cyan-500/10 sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                  {card.k}
                </p>
                <p className="mt-3 flex-1 text-lg font-medium leading-snug text-white">{card.v}</p>
                <p className="mt-2 text-sm leading-snug text-zinc-500">{card.sub}</p>
              </div>
            </LuxurySurface>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
