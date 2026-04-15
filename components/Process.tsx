import { MotionSection } from "./MotionSection";

const PIPE = [
  { t: "Анализ", d: "ниша и аудитория" },
  { t: "Стратегия", d: "цели и фокус" },
  { t: "Контент", d: "лента и форматы" },
  { t: "Прогрев", d: "сторис и доверие" },
  { t: "Заявки", d: "лиды в Direct" },
  { t: "Продажи", d: "воронка и деньги" },
] as const;

export function Process() {
  return (
    <MotionSection id="process" className="relative border-y border-white/[0.04] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
              Система
            </p>
            <h2 className="font-display mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              От анализа до заявок и продаж
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-500 sm:text-right">
            Один непрерывный поток: каждый этап подпитывает следующий, без разрыва между стратегией
            и монетизацией.
          </p>
        </div>

        <div className="mt-6 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-stretch gap-0 sm:min-w-0 sm:w-full">
            {PIPE.map((step, idx) => (
              <div key={step.t} className="flex items-stretch">
                <div className="flex w-[104px] flex-col rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2.5 sm:flex-1 sm:px-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-500/85">
                    {step.t}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-500">{step.d}</p>
                </div>
                {idx < PIPE.length - 1 ? (
                  <div
                    className="flex w-5 shrink-0 items-center justify-center text-cyan-600/50"
                    aria-hidden
                  >
                    <span className="text-xs font-light">→</span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
