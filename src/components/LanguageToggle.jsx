import { useLanguage } from "../lib/i18n";

const cn = (...c) => c.filter(Boolean).join(" ");

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="inline-flex rounded-full border border-black/10 bg-white p-1 shadow-sm">
      {["EL", "EN"].map((k) => {
        const active = lang === k;
        return (
          <button
            key={k}
            onClick={() => setLang(k)}
            className={cn(
              "px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200",
              active ? "bg-orange-200 text-zinc-900" : "text-zinc-500 hover:text-zinc-700"
            )}
          >
            {k}
          </button>
        );
      })}
    </div>
  );
}
