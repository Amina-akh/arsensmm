import { MotionSection } from "./MotionSection";
import { LuxurySurface } from "./LuxurySurface";

type Props = { images: string[] };

/** Отдельный блок после кейсов: кадры из public/moodboard (или public/cases/moodboard), сетка, без обрезки */
export function MoodboardSection({ images }: Props) {
  if (!images.length) return null;

  const gridClass =
    images.length <= 2
      ? "grid grid-cols-1 gap-6 sm:grid-cols-2"
      : images.length === 3
        ? "grid grid-cols-1 gap-5 sm:grid-cols-3"
        : "grid grid-cols-2 gap-4 sm:grid-cols-2 lg:gap-6";

  return (
    <MotionSection
      id="moodboard"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
        Moodboard
      </p>
      <h2 className="font-display mt-3 max-w-2xl text-xl font-semibold leading-snug text-white sm:text-2xl">
        Референсы и визуальный ряд отдельно от кейсов
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-500">
        Референсы и настроение бренда: аккуратная сетка, без обрезки кадра, чтобы сохранить
        целостность идеи.
      </p>
      <LuxurySurface className="mt-8 rounded-3xl">
        <div className="glass rounded-[inherit] p-5 ring-1 ring-cyan-500/15 sm:p-8">
          <div className={gridClass}>
            {images.map((src, i) => (
              <div
                key={src}
                className="flex min-h-[120px] items-center justify-center rounded-2xl border border-white/8 bg-black/20 p-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Moodboard ${i + 1}`}
                  className="h-auto max-h-[200px] w-auto max-w-full object-contain sm:max-h-[220px]"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </LuxurySurface>
    </MotionSection>
  );
}
