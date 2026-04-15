/** Единый luxury-фон: тёмный базовый слой + мягкие неоново-синие градиенты без «швов» */
export function SiteAmbient() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-30 bg-[#050608]" aria-hidden />
      <div className="pointer-events-none fixed inset-0 -z-20" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-[#070a10] via-[#06080d] to-[#080c14]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_-15%,rgba(56,189,248,0.09),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_100%_40%,rgba(59,130,246,0.07),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_0%_70%,rgba(37,99,235,0.06),transparent_48%)]" />
      </div>
    </>
  );
}
