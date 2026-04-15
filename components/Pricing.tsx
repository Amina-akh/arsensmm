"use client";

import { MotionSection } from "./MotionSection";
import { LuxurySurface } from "./LuxurySurface";
import { CustomTariffBuilder } from "./CustomTariffBuilder";
import { TELEGRAM_URL } from "@/lib/site";

type Plan = {
  key: string;
  name: string;
  price: string;
  badges: string[];
  hook?: string;
  features: string[];
  popular?: boolean;
  max?: boolean;
};

const WORK_ROW = [
  { n: "1", t: "Бриф", d: "цели и контекст" },
  { n: "2", t: "Запуск", d: "план и контент" },
  { n: "3", t: "Ведение", d: "ритм и аналитика" },
] as const;

const PLANS: Plan[] = [
  {
    key: "basic",
    name: "БАЗОВЫЙ",
    price: "35 000",
    badges: ["Старт"],
    features: [
      "Ведение аккаунта и стабильное присутствие в ленте",
      "Контент-план и согласованный календарь публикаций",
      "До 10 Reels в месяц",
      "До 10 постов в месяц",
      "Базовый разбор аккаунта и ниши",
      "Кросспостинг в доступные площадки",
    ],
  },
  {
    key: "standard",
    name: "СТАНДАРТ",
    price: "50 000",
    badges: ["Основной"],
    popular: true,
    hook: "Оптимальный вход, когда нужен рост, а не только постинг",
    features: [
      "Всё из базового",
      "Полный анализ аккаунта и ниши",
      "Контент-стратегия под заявки",
      "До 15 Reels в месяц",
      "До 10 постов в месяц",
      "Сценарии под видео",
      "Идеи для сторис и прогрева",
    ],
  },
  {
    key: "premium",
    name: "ПРЕМИУМ",
    price: "100 000",
    badges: ["Продюсирование"],
    max: true,
    hook: "Полный цикл: от стратегии до воронки и контроля результата",
    features: [
      "Всё из стандарта",
      "20–25 Reels в месяц",
      "До 20 постов в месяц",
      "Стратегия продвижения и позиционирование",
      "Воронка продаж и точки касания",
      "Лид-магнит и упаковка оффера",
      "Прогрев сторис под заявки",
      "Скрипты для Direct",
      "Регулярная аналитика и корректировки",
      "Личный контроль Арсена",
    ],
  },
];

export function Pricing() {
  return (
    <MotionSection id="pricing" className="relative border-y border-white/[0.04] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
              Тарифы
            </p>
            <h2 className="font-display mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Форматы работы
            </h2>
            <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-zinc-500 sm:text-sm">
              Прозрачный состав и понятные входы. Детали под ваш запрос уточняем на коротком созвоне
              или в переписке.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 sm:gap-3 sm:px-4">
          {WORK_ROW.map((s, i) => (
            <div key={s.n} className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-500/25 bg-cyan-500/10 text-[10px] font-semibold text-cyan-200">
                  {s.n}
                </span>
                <div>
                  <p className="text-xs font-medium text-white">{s.t}</p>
                  <p className="text-[10px] text-zinc-500">{s.d}</p>
                </div>
              </div>
              {i < WORK_ROW.length - 1 ? (
                <span className="text-zinc-600" aria-hidden>
                  →
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <LuxurySurface key={plan.key} className="rounded-2xl">
              <div
                className={`relative flex h-full flex-col rounded-[inherit] p-5 ring-1 sm:p-6 ${
                  plan.popular
                    ? "glass-strong ring-cyan-500/28 shadow-[0_0_40px_-18px_rgba(56,189,248,0.22)]"
                    : "glass ring-white/[0.07]"
                }`}
              >
                <div className="absolute right-3 top-3 flex flex-wrap justify-end gap-1">
                  {plan.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-cyan-200/90"
                    >
                      {b}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-xs font-medium tracking-wide text-zinc-400">{plan.name}</p>
                <p className="font-price mt-2 text-[1.75rem] font-medium leading-none tracking-tight text-white sm:text-[2rem]">
                  {plan.price}
                  <span className="ml-1 text-base font-normal text-zinc-500">₽</span>
                </p>
                {plan.hook ? (
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">{plan.hook}</p>
                ) : null}

                <p className="mt-4 text-[9px] font-semibold uppercase tracking-wider text-zinc-600">
                  Что входит
                </p>
                <ul className="mt-2 flex-1 space-y-1.5">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="border-l border-cyan-500/18 pl-2.5 text-xs leading-snug text-zinc-300 sm:text-sm"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex h-11 items-center justify-center rounded-full text-xs font-semibold transition sm:text-sm ${
                    plan.popular
                      ? "bg-white text-zinc-950 hover:bg-zinc-100"
                      : plan.max
                        ? "bg-gradient-to-r from-cyan-600 to-blue-700 text-white hover:opacity-95"
                        : "border border-white/10 bg-white/[0.04] text-white hover:border-cyan-500/28"
                  }`}
                >
                  Обсудить {plan.name.toLowerCase()}
                </a>
              </div>
            </LuxurySurface>
          ))}
        </div>

        <CustomTariffBuilder />
      </div>
    </MotionSection>
  );
}
