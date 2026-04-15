import { TELEGRAM_URL } from "@/lib/site";

type CtaStripProps = {
  title: string;
  subtitle?: string;
  button: string;
  href?: string;
};

export function CtaStrip({ title, subtitle, button, href = TELEGRAM_URL }: CtaStripProps) {
  const external = href.startsWith("http");
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-950/40 via-transparent to-blue-950/30 p-5 shadow-[0_0_40px_-20px_rgba(56,189,248,0.25)] sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="font-medium text-white">{title}</p>
          {subtitle ? <p className="mt-1 text-sm text-zinc-500">{subtitle}</p> : null}
        </div>
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
        >
          {button}
        </a>
      </div>
    </div>
  );
}
