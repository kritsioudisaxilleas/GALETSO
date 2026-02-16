import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Welcome() {
  const { lang } = useLanguage();

  return (
    <TemplatePage
      title={{
        EL: "Καλώς Ήρθατε",
        EN: "Welcome",
      }}
    >
      <div className="space-y-6 text-sm text-zinc-700 leading-relaxed">

        {/* Intro */}
        <div>
          <h2 className="font-semibold text-zinc-900 mb-2">
            {t(lang, {
              EL: "Χαιρόμαστε που σας φιλοξενούμε!",
              EN: "We’re happy to host you!",
            })}
          </h2>
          <p>
            {t(lang, {
              EL: "Καλώς ήρθατε στο Galetso – The Quiet Escape. Ευχόμαστε η διαμονή σας να είναι άνετη και ξεκούραστη.",
              EN: "Welcome to Galetso – The Quiet Escape. We hope your stay is comfortable and relaxing.",
            })}
          </p>
        </div>

        {/* Basics */}
        <div className="rounded-xl border border-black/5 bg-zinc-50 p-4">
          <h3 className="font-semibold text-zinc-900 mb-2">
            {t(lang, {
              EL: "Βασικές Πληροφορίες",
              EN: "Basic Information",
            })}
          </h3>

          <ul className="list-disc pl-5 space-y-1">
            <li>
              {t(lang, { EL: "Check-in: 15:00", EN: "Check-in: 15:00" })}
            </li>
            <li>
              {t(lang, { EL: "Check-out: 11:00", EN: "Check-out: 11:00" })}
            </li>
            <li>
              {t(lang, { EL: "Δωρεάν Wi-Fi", EN: "Free Wi-Fi" })}
            </li>
            <li>
              {t(lang, { EL: "Κλιματισμός σε όλους τους χώρους", EN: "Air conditioning in all rooms" })}
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-zinc-900 mb-2">
            {t(lang, {
              EL: "Επικοινωνία",
              EN: "Contact",
            })}
          </h3>
          <p>
            {t(lang, {
              EL: "Για οτιδήποτε χρειαστείτε κατά τη διάρκεια της διαμονής σας, επικοινωνήστε μαζί μας:",
              EN: "If you need anything during your stay, please contact us:",
            })}
          </p>
          <p className="mt-2 font-semibold">
            +30 6945294529
          </p>
        </div>

      </div>
    </TemplatePage>
  );
}
