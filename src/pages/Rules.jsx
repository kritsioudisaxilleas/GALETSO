import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Rules() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Κανόνες Σπιτιού", EN: "House Rules" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            {t(lang, {
              EL: "Απαγορεύεται το κάπνισμα στους εσωτερικούς χώρους.",
              EN: "No smoking inside the house.",
            })}
          </li>
          <li>
            {t(lang, {
              EL: "Μην πετάτε χαρτί στις τουαλέτες — χρησιμοποιήστε τους κάδους που παρέχονται.",
              EN: "Do not throw paper in the toilets — please use the bins provided.",
            })}
          </li>
          <li>
            {t(lang, {
              EL: "Δεν επιτρέπονται τα πάρτι.",
              EN: "Parties are not allowed.",
            })}
          </li>
         
        </ul>

        
      </div>
    </TemplatePage>
  );
}
