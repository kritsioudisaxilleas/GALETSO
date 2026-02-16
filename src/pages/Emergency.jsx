import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Emergency() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Επείγοντα", EN: "Emergency" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-1">
          <p><strong>{t(lang, { EL: "Αστυνομία", EN: "Police" })}:</strong> 100</p>
          <p><strong>{t(lang, { EL: "Ασθενοφόρο", EN: "Ambulance" })}:</strong> 166</p>
          <p><strong>{t(lang, { EL: "Πυροσβεστική", EN: "Fire Dept." })}:</strong> 199</p>
          <p><strong>{t(lang, { EL: "Ευρωπαϊκό", EN: "EU Emergency" })}:</strong> 112</p>
        </div>

        <div>
          <h2 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Host", EN: "Host" })}
          </h2>
          <p>
            {t(lang, {
              EL: "Για άμεση βοήθεια/οδηγίες καλέστε:",
              EN: "For immediate help/instructions call:",
            })}{" "}
            <strong>+30 6945294529</strong>
          </p>
        </div>

        <p className="text-zinc-500">
          {t(lang, {
            EL: "Σε πραγματικό επείγον περιστατικό, καλέστε πρώτα τις υπηρεσίες έκτακτης ανάγκης.",
            EN: "In a real emergency, call emergency services first.",
          })}
        </p>
      </div>
    </TemplatePage>
  );
}
