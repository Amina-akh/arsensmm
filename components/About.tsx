import { MotionSection } from "./MotionSection";
import { LuxurySurface } from "./LuxurySurface";

export function About() {
  return (
    <MotionSection
      id="about"
      className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
        Обо мне
      </p>
      <LuxurySurface className="mt-4 rounded-3xl">
        <div className="glass rounded-[inherit] px-5 py-7 ring-1 ring-cyan-500/10 sm:px-8 sm:py-9">
          <div className="mx-auto max-w-3xl space-y-5 text-[0.95rem] leading-[1.75] text-zinc-300 sm:text-lg sm:leading-[1.8]">
            <p className="text-pretty">
              Меня зовут Arsen. Я SMM-специалист с трёхлетним опытом.
            </p>
            <p className="text-pretty">
              Контент для меня — это система привлечения клиентов, а не просто набор постов.
            </p>
            <p className="text-pretty">
              За 3 года я выстроил чёткий процесс: от анализа ниши до создания воронок, которые
              приводят к заявкам и продажам.
            </p>
          </div>
        </div>
      </LuxurySurface>
    </MotionSection>
  );
}
