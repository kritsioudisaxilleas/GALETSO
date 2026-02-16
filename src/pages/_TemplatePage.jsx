import { useNavigate } from "react-router-dom";
import { useLanguage, t } from "../lib/i18n";

export default function TemplatePage({ title, children }) {
  const nav = useNavigate();
  const { lang } = useLanguage();

  return (
    <>
      <button
        onClick={() => nav(-1)}
        className="mt-8 text-sm font-semibold text-zinc-700 hover:text-zinc-900"
      >
        ← {t(lang, { EL: "Πίσω", EN: "Back" })}
      </button>

      <h1 className="mt-6 text-3xl font-extrabold text-zinc-800">
        {typeof title === "string" ? title : t(lang, title)}
      </h1>

      <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        {children}
      </div>
    </>
  );
}
