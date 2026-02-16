import LanguageToggle from "./LanguageToggle";
import { useLanguage, t } from "../lib/i18n";

export default function Layout({ children }) {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-[#faf7f3] text-zinc-900">
      <div className="mx-auto max-w-[1050px] px-5 py-10">
        {/* top header row */}
        <div className="flex items-start justify-between">
          <div className="text-sm font-semibold text-zinc-700">
            {t(lang, { EL: "Καλωσήρθατε στο Galetso- The Quiet Escape.", EN: "Welcome to Galetso- The Quiet Escape." })}
          </div>
          <LanguageToggle />
        </div>

        {children}
      </div>
    </div>
  );
}
