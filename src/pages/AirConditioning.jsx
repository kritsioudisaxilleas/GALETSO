import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function AirConditioning() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Κλιματισμός", EN: "Air Conditioning" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <div>
          <h2 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Γρήγορες οδηγίες", EN: "Quick guide" })}
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              {t(lang, {
                EL: "Ανοίξτε με (ON/OFF).",
                EN: "Turn with (ON/OFF).",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Ιδανική θερμοκρασία: 22–24°C.",
                EN: "Recommended temperature: 22–24°C.",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Παρακαλούμε κλείνετε τον κλιματισμό όταν φεύγετε.",
                EN: "Please turn it off when leaving.",
              })}
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-black/5 bg-zinc-50 p-4">
          <h3 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Σημείωση", EN: "Note" })}
          </h3>
          <p>
            {t(lang, {
              EL: "Το κλιματιστικό απενεργοποιείται αυτόματα μετά από 2 λεπτά όταν οι πόρτες είναι ανοιχτές. Παρακαλούμε να τις διατηρείτε πάντα κλειστές.",
              EN: "The air-condition turns off automatically after 2 minutes if doors are open. Please always keep the doors closed.",
            })}
          </p>
        </div>
      </div>
    </TemplatePage>
  );
}
