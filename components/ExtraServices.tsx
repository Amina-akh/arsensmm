import { MotionSection } from "./MotionSection";
import { LuxurySurface } from "./LuxurySurface";

const ITEMS = [
  "Упаковка Instagram",
  "Создание сайтов",
  "Сайт под бизнес и заявки",
  "Съёмка контента",
  "Студийная съёмка",
  "Съёмка Reels на локации",
  "Предметная и каталожная съёмка",
  "Лид-магниты",
  "Чек-листы и PDF под лид",
] as const;

export function ExtraServices() {
  return (
    <MotionSection className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <LuxurySurface className="rounded-3xl">
        <div className="glass flex flex-col gap-8 rounded-[inherit] p-6 ring-1 ring-cyan-500/12 sm:p-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Дополнительно
            </p>
            <h2 className="font-display mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Услуги вне тарифов
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              Подключаю по задаче: от визуала до съёмки и посадочных под поток заявок.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 sm:justify-start">
            {ITEMS.map((t) => (
              <li
                key={t}
                className="rounded-full border border-cyan-500/18 bg-cyan-500/[0.06] px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-500/35 hover:bg-cyan-500/10"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </LuxurySurface>
    </MotionSection>
  );
}
