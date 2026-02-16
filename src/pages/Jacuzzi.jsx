import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Jacuzzi() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Οδηγίες Jacuzzi", EN: "Jacuzzi Guide" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <div>
          <h2 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Χρήση", EN: "How to use" })}
          </h2>
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              {t(lang, { EL: "Κάντε ντους πριν μπείτε (χωρίς αντηλιακό ή λάδια).", EN: "Shower before entering (no sunscreen or oils)." })}
            </li>
            <li>
              {t(lang, {
                EL: "Μην χρησιμοποιείτε σαπούνια ή αφρόλουτρα στο νερό.",
                EN: "Do not use soaps or bubble bath in the water.",
              })}
            </li>
            
          </ol>
        </div>

        <div className="rounded-xl border border-red-200/60 bg-red-50/60 p-4">
          <h3 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Ασφάλεια", EN: "Safety" })}
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              {t(lang, {
                EL: "Δεν επιτρέπονται: Γυάλινα αντικείμενα, Φαγητό και Ρίψη αντικειμένων μέσα στο τζακούζι.",
                EN: "Not allowed : Glass objects,Food and Throwing objects inside the jacuzzi.",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Παιδιά κάτω των 15 ετών επιτρέπονται στο τζακούζι μόνο με επίβλεψη ενήλικα.",
                EN: "Children under the age of 15 are allowed in the jacuzzi only under adult supervision.",
              })}
            </li>
           
          </ul>
        </div>
      </div>
    </TemplatePage>
  );
}
