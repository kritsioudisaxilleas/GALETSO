import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function BBQ() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Χώρος BBQ", EN: "BBQ Area" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <div>
          <h2 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Οδηγίες χρήσης", EN: "How to use" })}
          </h2>
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              {t(lang, {
                EL: "Μην αφήνετε τη φωτιά χωρίς επίβλεψη σε καμία περίπτωση.",
                EN: "Do not leave fire unattended at any time.",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Η χρήση του BBQ ενδέχεται να περιοριστεί κατά τις ημέρες υψηλού κινδύνου πυρκαγιάς.",
                EN: " BBQ use may be restricted during high fire-risk days.",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Η ασφάλεια προέχει πάντα.",
                EN: "Safety first at all times.",
              })}
            </li>
          </ol>
        </div>

       
      </div>
    </TemplatePage>
  );
}
