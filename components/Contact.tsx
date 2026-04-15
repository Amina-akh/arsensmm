"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { MotionSection } from "./MotionSection";
import { LuxurySurface } from "./LuxurySurface";
import { TELEGRAM_URL, TELEGRAM_USERNAME } from "@/lib/site";

export function Contact() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = [name && `Имя: ${name}`, contact && `Контакт: ${contact}`, message && message]
      .filter(Boolean)
      .join("\n");
    const url = `${TELEGRAM_URL}?text=${encodeURIComponent(text || "Здравствуйте, хочу обсудить проект.")}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <MotionSection
      id="contact"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pb-28"
    >
      <LuxurySurface className="rounded-3xl">
        <div className="glass-strong overflow-hidden rounded-[inherit] ring-1 ring-cyan-500/15">
          <div className="grid lg:grid-cols-2">
            <div className="border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
                Связь
              </p>
              <h2 className="font-display mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Telegram
              </h2>
              <p className="mt-4 text-sm text-zinc-400">
                Основной канал: быстрый ответ и бриф по делу.
              </p>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-600 to-blue-700 px-8 text-sm font-semibold text-white"
              >
                Написать
              </a>
              <p className="mt-4 font-mono text-xs text-zinc-600">@{TELEGRAM_USERNAME}</p>
            </div>
            <motion.form
              onSubmit={onSubmit}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="flex flex-col gap-4 p-8 sm:p-10"
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500/40"
                placeholder="Имя"
                autoComplete="name"
              />
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500/40"
                placeholder="Контакт"
                autoComplete="tel"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-cyan-500/40"
                placeholder="Кратко о задаче"
              />
              <button
                type="submit"
                className="mt-1 inline-flex h-12 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-sm font-semibold text-cyan-50 transition hover:bg-cyan-500/20"
              >
                Отправить в Telegram
              </button>
            </motion.form>
          </div>
        </div>
      </LuxurySurface>
    </MotionSection>
  );
}
