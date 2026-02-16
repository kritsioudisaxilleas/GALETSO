import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Cleaning() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Καθαριότητα & Υπηρεσίες", EN: "Cleaning & Services" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <div>
         
          <ul className="list-disc pl-5 space-y-1">
            <li>{t(lang, { EL: "Η υπηρεσία καθαριότητας είναι διαθέσιμη καθημερινά από 08:00 έως 16:00.", EN: "Housekeeping is available daily from 08:00 to 16:00." })}</li>
            <li>{t(lang, { EL: "Εάν χρειάζεστε επιπλέον καθαρισμό ή καθαρές πετσέτες/σεντόνια, παρακαλούμε ενημερώστε μας εκ των προτέρων.", EN: "If you need extra cleaning or fresh towels/linens, please let us know in advance." })}</li>

          </ul>
        </div>

       
      </div>
    </TemplatePage>
  );
}
