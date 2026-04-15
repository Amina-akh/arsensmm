"use client";

import { motion } from "framer-motion";
import { MotionSection } from "./MotionSection";
import { GrowthChart } from "./GrowthChart";
import { PhotoCarousel } from "./PhotoCarousel";
import { LuxurySurface } from "./LuxurySurface";
import { TELEGRAM_URL } from "@/lib/site";

export type CasesProps = {
  gidImages: string[];
  albinaImages: string[];
  faridImages: string[];
};

function formatNum(n: number) {
  return new Intl.NumberFormat("ru-RU").format(n);
}

function CaseFlowStrip() {
  const steps = ["Запрос", "Упаковка", "Контент", "Охваты", "Заявки"];
  return (
    <div className="mt-6 border-t border-white/[0.06] pt-5">
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
        Логика роста
      </p>
      <div className="mt-4 flex items-start justify-between gap-2 sm:gap-3">
        {steps.map((s) => (
          <div key={s} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/90 shadow-[0_0_10px_rgba(34,211,238,0.45)]" />
            <span className="text-center text-[10px] font-medium leading-tight text-zinc-400">
              {s}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
    </div>
  );
}

function CaseFormatChips() {
  const chips = ["Визуал", "Сторис", "Посты", "Оформление"];
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      {chips.map((c) => (
        <span
          key={c}
          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-400"
        >
          {c}
        </span>
      ))}
    </div>
  );
}

function EmptyCaseHint() {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 bg-black/25 p-8 text-center">
      <p className="text-sm leading-relaxed text-zinc-500">
        Визуалы появятся здесь автоматически, как только будут готовы материалы по проекту.
      </p>
    </div>
  );
}

function StatArrow() {
  return <span className="mx-1 text-xs text-zinc-600">→</span>;
}

export function Cases({
  gidImages,
  albinaImages,
  faridImages,
}: CasesProps) {
  const fade = { initial: { opacity: 0, y: 8 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <MotionSection id="cases" className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
            Кейсы
          </p>
          <h2 className="font-display mt-3 max-w-xl text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Работы, где виден рост: охваты, аудитория, заявки
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-500">
            Листайте галереи свайпом или стрелками. Одинаковый кадр для каждого проекта, без скачков
            вёрстки.
          </p>
        </div>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-cyan-500/25 bg-cyan-500/10 px-5 text-sm font-medium text-cyan-50 transition hover:bg-cyan-500/20"
        >
          Запросить разбор
        </a>
      </div>

      <div className="mt-14 flex flex-col gap-10 lg:gap-12">
        <LuxurySurface className="rounded-3xl">
          <motion.article
            {...fade}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass overflow-hidden rounded-[inherit] ring-1 ring-cyan-500/12"
          >
            <div className="grid lg:grid-cols-5">
              <div className="border-b border-white/10 p-6 sm:p-8 lg:col-span-2 lg:border-b-0 lg:border-r">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  Кейс 01
                </p>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                  Как я упаковал гида и вывел его в стабильный поток клиентов
                </h3>
                <p className="mt-2 text-sm text-zinc-500">Туризм, личный бренд</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Стратегия под сезонность, усиление доверия и контент, который ведёт к диалогу, а не
                  просто к лайкам.
                </p>
                <CaseFlowStrip />
                <ul className="mt-5 space-y-2.5 text-sm leading-snug text-zinc-400">
                  {[
                    "упаковка и позиционирование",
                    "Reels и точки входа в бренд",
                    "сторис и прогрев",
                    "скрипты и заявки",
                  ].map((x) => (
                    <li key={x} className="border-l border-cyan-500/20 pl-3">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-8 lg:col-span-3">
                <CaseFormatChips />
                {gidImages.length ? (
                  <PhotoCarousel title="Галерея проекта" images={gidImages} />
                ) : (
                  <EmptyCaseHint />
                )}
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Подписчики
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-0.5">
                      <span className="case-stat-value-muted text-xl">{formatNum(41900)}</span>
                      <StatArrow />
                      <span className="case-stat-value text-2xl font-medium sm:text-3xl">
                        {formatNum(62800)}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Охваты
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-0.5">
                      <span className="case-stat-value-muted text-xl">{formatNum(156000)}</span>
                      <StatArrow />
                      <span className="case-stat-value text-2xl font-medium sm:text-3xl">
                        {formatNum(7300000)}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-emerald-500/12 bg-emerald-500/[0.06] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Сезон
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-0.5">
                      <span className="text-lg text-zinc-300">~100 000 ₽</span>
                      <StatArrow />
                      <span className="bg-gradient-to-r from-emerald-200 to-cyan-200 bg-clip-text text-xl font-medium text-transparent">
                        до 800 000 ₽
                      </span>
                    </div>
                  </div>
                </div>
                <GrowthChart label="Динамика охватов" className="mt-4 rounded-xl bg-black/30 p-3" />
              </div>
            </div>
          </motion.article>
        </LuxurySurface>

        <LuxurySurface className="rounded-3xl">
          <motion.article
            {...fade}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="glass overflow-hidden rounded-[inherit] ring-1 ring-cyan-500/12"
          >
            <div className="grid lg:grid-cols-5">
              <div className="border-b border-white/10 p-6 sm:p-8 lg:col-span-2 lg:border-b-0 lg:border-r">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  Кейс 02
                </p>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                  Системный поток клиентов для турагента через Instagram
                </h3>
                <p className="mt-2 text-sm text-zinc-500">Тревел, входящие заявки</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Упаковка под доверие, контент под разные воронки и выход в смежные форматы без
                  хаоса в команде.
                </p>
                <CaseFlowStrip />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-3">
                <CaseFormatChips />
                {albinaImages.length ? (
                  <PhotoCarousel title="Визуал и охваты" images={albinaImages} />
                ) : (
                  <EmptyCaseHint />
                )}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-[10px] font-semibold uppercase text-zinc-500">Подписчики</p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-0.5">
                      <span className="case-stat-value-muted text-xl">{formatNum(2883)}</span>
                      <StatArrow />
                      <span className="case-stat-value text-3xl font-medium">{formatNum(4133)}</span>
                    </div>
                    <GrowthChart label="Активность" className="mt-4" />
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-[10px] font-semibold uppercase text-zinc-500">Охваты</p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-0.5">
                      <span className="case-stat-value-muted text-xl">{formatNum(13667)}</span>
                      <StatArrow />
                      <span className="case-stat-value text-3xl font-medium">{formatNum(360000)}</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                      Плюс TikTok, Shorts и Likee: сотни тысяч просмотров на коротких форматах.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </LuxurySurface>

        <LuxurySurface className="rounded-3xl">
          <motion.article
            {...fade}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass overflow-hidden rounded-[inherit] ring-1 ring-cyan-500/12"
          >
            <div className="grid lg:grid-cols-5">
              <div className="border-b border-white/10 p-6 sm:p-8 lg:col-span-2 lg:border-b-0 lg:border-r">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  Кейс 03
                </p>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                  Рост заявок в недвижимости через стратегию и контент
                </h3>
                <p className="mt-2 text-sm font-medium text-cyan-200/80">
                  Пример упаковки аккаунта по недвижимости
                </p>
                <p className="mt-1.5 text-sm text-zinc-500">Недвижимость, экспертный образ</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Визуал и структура профиля под самостоятельное ведение: чтобы лента работала на
                  кредит доверия и первый контакт.
                </p>
                <CaseFlowStrip />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-3">
                <CaseFormatChips />
                {faridImages.length ? (
                  <PhotoCarousel title="Презентация объекта и бренда" images={faridImages} />
                ) : (
                  <EmptyCaseHint />
                )}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    { k: "Профиль", v: "Продающий вид" },
                    { k: "Позиционирование", v: "Чёткое УТП" },
                    { k: "Контент", v: "База для роста" },
                    { k: "Доверие", v: "Экспертный образ" },
                  ].map((x) => (
                    <div key={x.k} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="text-[10px] font-semibold uppercase text-zinc-500">{x.k}</p>
                      <p className="mt-2 text-lg font-medium text-white">{x.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </LuxurySurface>
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-600 to-blue-700 px-8 text-sm font-semibold text-white shadow-[0_0_40px_-14px_rgba(56,189,248,0.4)] transition hover:opacity-95"
        >
          Обсудить ваш проект
        </a>
      </div>
    </MotionSection>
  );
}
