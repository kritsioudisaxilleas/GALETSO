import TemplatePage from "./_TemplatePage";
import { useLanguage, t } from "../lib/i18n";

export default function Checkout() {
  const { lang } = useLanguage();

  return (
    <TemplatePage title={{ EL: "Πριν Αναχωρήσετε", EN: "Before You Leave" }}>
      <div className="space-y-6 text-sm text-zinc-700">
        <div>
          <h2 className="font-semibold text-zinc-900 mb-2">
            {t(lang, { EL: "Checklist", EN: "Checklist" })}
          </h2>
          <div className="space-y-2">

            <p>
              {t(lang, {
                EL: "Εάν απολαύσατε τη διαμονή σας στο Galetso, θα εκτιμούσαμε ιδιαίτερα μια θετική κριτική.",
                EN: "f you enjoyed your stay at Galetso, we would greatly appreciate a positive review.",
              })}
            </p>
            <p>
              {t(lang, {
                EL: "Η υποστήριξή σας μας βοηθά να συνεχίσουμε να προσφέρουμε μια ήσυχη και ποιοτική εμπειρία φιλοξενίας. Σας ευχαριστούμε που επιλέξατε το Galetso.",
                EN: "Your support helps us continue offering a quiet and premium hospitality experience. Thank you for choosing Galetso.",
              })}
            </p>
            
          </div>
        </div>

        <div className="rounded-xl border border-black/5 bg-zinc-50 p-4">
          <p>
            {t(lang, {
              EL: "Αν κάτι έχει σπάσει ή χρειάζεται επισκευή, ενημερώστε μας για να το φροντίσουμε.",
              EN: "If something is broken or needs attention, please let us know.",
            })}
          </p>
        </div>
      </div>
    </TemplatePage>
  );
}
