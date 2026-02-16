import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Checkin() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Πρόσβαση", EN: "Access" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <div>
          <h2 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Οδηγίες εισόδου", EN: "Entry instructions" })}
          </h2>
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              {t(lang, {
                EL: "Πληκτρολογήστε τον προσωπικό σας κωδικό.",
                EN: "Enter your personal code.",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Πατήστε # και γυρίστε το πόμολο..",
                EN: "Press # and turn the handle.",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Ο κωδικός απενεργοποιείται αυτόματα μετά το check-out.",
                EN: "The code is automatically deactivated after check-out.",
              })}
            </li>
            <li>
              {t(lang, {
                EL: "Εάν χρησιμοποιείτε κάρτα: Τοποθετήστε την μπροστά στον αισθητήρα",
                EN: "If you are using a card: Hold it in front of the sensor.",
              })}
            </li>
          </ol>
        </div>

       
      </div>
    </TemplatePage>
  );
}
