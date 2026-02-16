import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Wifi() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Wi-Fi", EN: "Wi-Fi" }}>
      <div className="space-y-4 text-sm text-zinc-700">
        <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-200">
          <p>
            <strong>{t(lang, { EL: "Δίκτυο", EN: "Network" })}:</strong> Galetso
          </p>
          <p>
            <strong>{t(lang, { EL: "Κωδικός", EN: "Password" })}:</strong> galetso2025
          </p>
        </div>

        <p>
          {t(lang, {
            EL: "Αν έχετε πρόβλημα σύνδεσης, δοκιμάστε να απενεργοποιήσετε/ενεργοποιήσετε το Wi-Fi στο κινητό σας ή να κάνετε επανεκκίνηση του router.",
            EN: "If you have connection issues, try toggling Wi-Fi on your phone or restarting the router.",
          })}
        </p>

        <p className="text-zinc-500">
          {t(lang, {
            EL: "Αν συνεχιστεί, επικοινωνήστε μαζί μας.",
            EN: "If it continues, please contact us.",
          })}
        </p>
      </div>
    </TemplatePage>
  );
}
