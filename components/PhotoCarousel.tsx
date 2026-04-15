"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PhotoCarouselProps = {
  images: string[];
  title?: string;
};

const SWIPE = 48;
const TAP = 14;

/**
 * Карусель: фиксированная высота, object-contain (полный кадр).
 * Свайп, тап по кадру (следующий), стрелки на десктопе; scrollTo по ширине слайда.
 */
export function PhotoCarousel({ images, title }: PhotoCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef({ x0: 0, y0: 0, t0: 0, tracking: false });
  const ignoreClickUntil = useRef(0);
  const [i, setI] = useState(0);

  const scrollToIndex = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track || !images.length) return;
      const clamped = Math.max(0, Math.min(images.length - 1, idx));
      const w = track.clientWidth;
      if (w <= 0) return;
      const coarse =
        typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches;
      track.scrollTo({
        left: clamped * w,
        top: 0,
        behavior: coarse ? "auto" : "smooth",
      });
      setI(clamped);
    },
    [images.length],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !images.length) return;

    const syncIndex = () => {
      const w = track.clientWidth || 1;
      const idx = Math.round(track.scrollLeft / w);
      setI(Math.max(0, Math.min(images.length - 1, idx)));
    };

    track.addEventListener("scroll", syncIndex, { passive: true });
    const ro = new ResizeObserver(() => syncIndex());
    ro.observe(track);

    return () => {
      track.removeEventListener("scroll", syncIndex);
      ro.disconnect();
    };
  }, [images.length]);

  const goPrev = useCallback(() => {
    scrollToIndex(i - 1);
  }, [i, scrollToIndex]);

  const goNext = useCallback(() => {
    scrollToIndex(i + 1);
  }, [i, scrollToIndex]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchRef.current = {
      x0: t.clientX,
      y0: t.clientY,
      t0: Date.now(),
      tracking: true,
    };
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const tr = touchRef.current;
      if (!tr.tracking) return;
      tr.tracking = false;
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - tr.x0;
      const dy = t.clientY - tr.y0;
      const dt = Date.now() - tr.t0;

      if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) {
        ignoreClickUntil.current = Date.now() + 500;
        if (dx < 0) goNext();
        else goPrev();
        return;
      }

      if (Math.abs(dx) < TAP && Math.abs(dy) < TAP && dt < 450) {
        ignoreClickUntil.current = Date.now() + 500;
        goNext();
      }
    },
    [goNext, goPrev],
  );

  if (!images.length) return null;

  return (
    <div className="mt-2">
      <div className="mb-2 flex items-end justify-between gap-3">
        {title ? (
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
            {title}
          </p>
        ) : (
          <span />
        )}
        <span className="font-price text-[10px] tabular-nums text-zinc-600">
          {i + 1} / {images.length}
        </span>
      </div>
      <div className="relative isolate h-[260px] w-full overflow-hidden rounded-2xl bg-zinc-950 ring-1 ring-white/[0.06] sm:h-[300px] md:h-[340px]">
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative z-0 flex h-full w-full touch-pan-x snap-x snap-mandatory overflow-x-auto scroll-smooth overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, idx) => (
            <div
              key={src}
              className="relative h-full w-full min-w-full shrink-0 snap-start bg-[#08090c]"
              onClick={(e) => {
                if (Date.now() < ignoreClickUntil.current) return;
                if (window.matchMedia("(pointer: fine)").matches) {
                  e.preventDefault();
                  goNext();
                }
              }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 896px"
                className="pointer-events-none object-contain object-center p-3 sm:p-4"
                priority={idx === 0}
                draggable={false}
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Назад"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            goPrev();
          }}
          className="touch-manipulation absolute left-1 top-1/2 z-[35] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-zinc-950/95 text-white shadow-lg backdrop-blur-md [-webkit-tap-highlight-color:transparent] md:flex md:left-2"
        >
          <ChevronLeft className="h-5 w-5 shrink-0" />
        </button>
        <button
          type="button"
          aria-label="Вперёд"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            goNext();
          }}
          className="touch-manipulation absolute right-1 top-1/2 z-[35] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-zinc-950/95 text-white shadow-lg backdrop-blur-md [-webkit-tap-highlight-color:transparent] md:flex md:right-2"
        >
          <ChevronRight className="h-5 w-5 shrink-0" />
        </button>
      </div>
      <div className="mt-2.5 flex justify-center gap-1.5">
        {images.map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            aria-label={`Слайд ${dotIdx + 1}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToIndex(dotIdx);
            }}
            className="touch-manipulation h-1 rounded-full transition-all duration-300 ease-out [-webkit-tap-highlight-color:transparent]"
            style={{
              width: dotIdx === i ? "1.75rem" : "0.375rem",
              backgroundColor: dotIdx === i ? "#22d3ee" : "#3f3f46",
              boxShadow:
                dotIdx === i ? "0 0 12px rgba(34, 211, 238, 0.45)" : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}
