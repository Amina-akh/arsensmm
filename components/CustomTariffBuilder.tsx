"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { LuxurySurface } from "./LuxurySurface";
import { TELEGRAM_URL } from "@/lib/site";

const SOCIAL = [
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "telegram", label: "Telegram" },
] as const;

const POSTS = [
  { id: "10", label: "10 постов / мес." },
  { id: "20", label: "20 постов / мес." },
  { id: "30", label: "30 постов / мес." },
] as const;

const REELS = [
  { id: "5", label: "5 Reels / мес." },
  { id: "10", label: "10 Reels / мес." },
  { id: "20", label: "20 Reels / мес." },
] as const;

const SHOOT = [
  { id: "none", label: "Без съёмки" },
  { id: "1", label: "1 съёмка" },
  { id: "2", label: "2 съёмки" },
  { id: "regular", label: "Регулярная съёмка" },
] as const;

const STRATEGY = [
  { id: "basic", label: "Базовый анализ" },
  { id: "full", label: "Полная стратегия" },
] as const;

const EXTRAS = [
  { id: "site", label: "Сайт" },
  { id: "magnet", label: "Лид-магнит" },
  { id: "funnel", label: "Воронка продаж" },
  { id: "scripts", label: "Скрипты продаж" },
] as const;

function Row({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-white/[0.06] py-3 last:border-0 last:pb-0">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition sm:text-xs ${
        active
          ? "border-cyan-500/45 bg-cyan-500/12 text-white"
          : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-cyan-500/25"
      }`}
    >
      {children}
    </button>
  );
}

export function CustomTariffBuilder() {
  const [social, setSocial] = useState<Record<string, boolean>>({});
  const [posts, setPosts] = useState<string>("");
  const [reels, setReels] = useState<string>("");
  const [shoot, setShoot] = useState<string>("");
  const [strategy, setStrategy] = useState<string>("");
  const [extras, setExtras] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setSocial((m) => ({ ...m, [id]: !m[id] }));
  };

  const toggleExtra = (id: string) => {
    setExtras((m) => ({ ...m, [id]: !m[id] }));
  };

  const telegramBody = useMemo(() => {
    const nets = SOCIAL.filter((x) => social[x.id]).map((x) => x.label);
    const postsLabel = POSTS.find((p) => p.id === posts)?.label ?? "не выбрано";
    const reelsLabel = REELS.find((r) => r.id === reels)?.label ?? "не выбрано";
    const shootLabel = SHOOT.find((s) => s.id === shoot)?.label ?? "не выбрано";
    const stratLabel = STRATEGY.find((s) => s.id === strategy)?.label ?? "не выбрано";
    const ex = EXTRAS.filter((x) => extras[x.id]).map((x) => x.label);
    return [
      "Здравствуйте, хочу обсудить индивидуальный пакет.",
      "",
      "Соцсети: " + (nets.length ? nets.join(", ") : "не выбрано"),
      "Посты: " + postsLabel,
      "Reels: " + reelsLabel,
      "Съёмка: " + shootLabel,
      "Стратегия: " + stratLabel,
      "Дополнительно: " + (ex.length ? ex.join(", ") : "нет"),
    ].join("\n");
  }, [social, posts, reels, shoot, strategy, extras]);

  return (
    <div className="mt-8">
      <LuxurySurface className="rounded-2xl">
        <div className="glass rounded-[inherit] p-5 ring-1 ring-cyan-500/12 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Калькулятор
          </p>
          <h3 className="font-display mt-1 text-lg font-semibold tracking-tight text-white sm:text-xl">
            Соберите пакет под задачу
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 sm:text-sm">
            Отметьте параметры. Отправьте запрос: я вернусь с ориентиром по срокам и следующим шагам.
          </p>

          <div className="mt-4 divide-y divide-white/[0.06] rounded-xl border border-white/[0.06] bg-black/20 px-3 sm:px-4">
            <Row title="Соцсети (можно несколько)">
              <div className="flex flex-wrap gap-1.5">
                {SOCIAL.map((x) => (
                  <Chip key={x.id} active={!!social[x.id]} onClick={() => toggle(x.id)}>
                    {x.label}
                  </Chip>
                ))}
              </div>
            </Row>
            <Row title="Контент: посты">
              <div className="flex flex-wrap gap-1.5">
                {POSTS.map((x) => (
                  <Chip key={x.id} active={posts === x.id} onClick={() => setPosts(x.id)}>
                    {x.label}
                  </Chip>
                ))}
              </div>
            </Row>
            <Row title="Видео: Reels">
              <div className="flex flex-wrap gap-1.5">
                {REELS.map((x) => (
                  <Chip key={x.id} active={reels === x.id} onClick={() => setReels(x.id)}>
                    {x.label}
                  </Chip>
                ))}
              </div>
            </Row>
            <Row title="Съёмка">
              <div className="flex flex-wrap gap-1.5">
                {SHOOT.map((x) => (
                  <Chip key={x.id} active={shoot === x.id} onClick={() => setShoot(x.id)}>
                    {x.label}
                  </Chip>
                ))}
              </div>
            </Row>
            <Row title="Стратегия">
              <div className="flex flex-wrap gap-1.5">
                {STRATEGY.map((x) => (
                  <Chip key={x.id} active={strategy === x.id} onClick={() => setStrategy(x.id)}>
                    {x.label}
                  </Chip>
                ))}
              </div>
            </Row>
            <Row title="Дополнительно">
              <div className="flex flex-wrap gap-1.5">
                {EXTRAS.map((x) => (
                  <Chip key={x.id} active={!!extras[x.id]} onClick={() => toggleExtra(x.id)}>
                    {x.label}
                  </Chip>
                ))}
              </div>
            </Row>
          </div>

          <a
            href={`${TELEGRAM_URL}?text=${encodeURIComponent(telegramBody)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-600 to-blue-700 text-sm font-semibold text-white shadow-[0_0_36px_-12px_rgba(56,189,248,0.4)] transition hover:opacity-95"
          >
            Рассчитать и обсудить
          </a>
        </div>
      </LuxurySurface>
    </div>
  );
}
