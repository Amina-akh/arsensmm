import { NAV, TELEGRAM_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} Арсен · SMM под коммерческий результат
        </p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-white">
              {n.label}
            </a>
          ))}
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-violet-300"
          >
            Telegram
          </a>
        </nav>
      </div>
    </footer>
  );
}
