import { useNavigate } from "react-router-dom";
import { useLanguage, t } from "../lib/i18n";
// @ts-ignore
import logo from "../assets/logo terracotta.png";
import tiktokLogo from "../assets/tiktok.png";
import instaLogo from "../assets/instagramlogo.png";
import facebookLogo from "../assets/facebooklogo.png";

import {
  Home as HomeIcon,
  KeyRound,
  Wifi,
  Wind,
  Droplets,
  Flame,
  Sparkles,
  ScrollText,
  LogOut,
  AlertTriangle,
  Instagram,
  Facebook,
} from "lucide-react";

const cn = (...c) => c.filter(Boolean).join(" ");

function Card({ icon: Icon, title, subtitle, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group w-full text-left bg-white/90 backdrop-blur rounded-2xl",
        "shadow-sm border border-black/5",
        "p-7 flex flex-col items-center gap-3 transition-all duration-200",
        "hover:-translate-y-1 hover:shadow-md",
        "focus:outline-none focus:ring-2 focus:ring-black/10"
      )}
    >
      <div className="h-12 w-12 rounded-2xl bg-orange-100/70 flex items-center justify-center">
        <Icon className="h-6 w-6 text-orange-500" />
      </div>

      <div className="text-center">
        <div className="text-[15px] font-semibold text-zinc-800">{title}</div>
        <div className="mt-1 text-sm text-zinc-500">{subtitle}</div>
      </div>
    </button>
  );
}

function Social({ label, bg, children, onClick }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 group">
      <div
        className={cn(
          "h-14 w-14 rounded-full flex items-center justify-center shadow-sm transition-transform duration-200",
          "group-hover:scale-[1.05]",
          bg
        )}
      >
        {children}
      </div>
      <div className="text-xs text-zinc-500">{label}</div>
    </button>
  );
}

export default function Home() {
  const nav = useNavigate();
  const { lang } = useLanguage();

  const cards = [
    {
      icon: HomeIcon,
      to: "/welcome",
      title: t(lang, { EL: "Καλώς Ήρθατε", EN: "Welcome" }),
      subtitle: t(lang, { EL: "Πληροφορίες υποδοχής", EN: "House info" }),
    },
    {
      icon: KeyRound,
      to: "/checkin",
      title: t(lang, { EL: "Πρόσβαση ", EN: "Access " }),
      subtitle: t(lang, { EL: "Οδηγίες εισόδου", EN: "Entry instructions" }),
    },
    {
      icon: Wifi,
      to: "/wifi",
      title: "Wi-Fi",
      subtitle: t(lang, { EL: "Σύνδεση στο διαδίκτυο", EN: "Internet connection" }),
    },
    {
      icon: Wind,
      to: "/air-conditioning",
      title: t(lang, { EL: "Κλιματισμός", EN: "Air Conditioning" }),
      subtitle: t(lang, { EL: "Οδηγίες χρήσης", EN: "How to use" }),
    },
    {
      icon: Droplets,
      to: "/jacuzzi",
      title: t(lang, { EL: "Οδηγίες Jacuzzi", EN: "Jacuzzi Guide" }),
      subtitle: t(lang, { EL: "Χρήση & ασφάλεια", EN: "Use & safety" }),
    },
    {
      icon: Flame,
      to: "/bbq",
      title: t(lang, { EL: "Χώρος BBQ", EN: "BBQ Area" }),
      subtitle: t(lang, { EL: "Οδηγίες χρήσης", EN: "How to use" }),
    },
    {
      icon: Sparkles,
      to: "/cleaning",
      title: t(lang, { EL: "Καθαριότητα & Υπηρεσίες", EN: "Cleaning & Services" }),
      subtitle: t(lang, { EL: "Επιπλέον υπηρεσίες", EN: "Extra services" }),
    },
    {
      icon: ScrollText,
      to: "/rules",
      title: t(lang, { EL: "Κανόνες Σπιτιού", EN: "House Rules" }),
      subtitle: t(lang, { EL: "Παρακαλώ διαβάστε", EN: "Please read" }),
    },
    {
      icon: LogOut,
      to: "/checkout",
      title: t(lang, { EL: "Πριν Αναχωρήσετε", EN: "Before You Leave" }),
      subtitle: t(lang, { EL: "Checkout οδηγίες", EN: "Checkout steps" }),
    },
  ];

  return (
    <>
      {/* LOGO */}
      <div className="mt-10 flex justify-center">
        <img
          src={logo}
          alt="Galetso logo"
          className="h-20 w-auto object-contain drop-shadow-sm"
        />
      </div>

      {/* GRID */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Card
            key={c.to}
            icon={c.icon}
            title={c.title}
            subtitle={c.subtitle}
            onClick={() => nav(c.to)}
          />
        ))}
      </div>

      {/* EMERGENCY */}
      <button
        onClick={() => nav("/emergency")}
        className={cn(
          "mt-12 w-full rounded-2xl border border-red-200/70 bg-red-50/70",
          "p-6 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
        )}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-12 w-12 rounded-2xl bg-red-100 flex items-center justify-center">
            <AlertTriangle className="h-6 w-6 text-red-500" />
          </div>
          <div className="text-[15px] font-semibold text-zinc-800">
            {t(lang, { EL: "Επείγοντα", EN: "Emergency" })}
          </div>
          <div className="text-sm text-zinc-600">
            {t(lang, { EL: "Σημαντικά τηλέφωνα", EN: "Important contacts" })}
          </div>
        </div>
      </button>

      {/* SOCIAL */}
      <div className="mt-12 flex items-center justify-center gap-10">
        <Social
  label="Instagram"
  bg="bg-white border border-black/10"
  onClick={() => window.open("https://www.instagram.com/galetso_/", "_blank")}
>
  <img
    src={instaLogo}
    alt="Instagram"
    className="h-6 w-6 object-contain"
  />
</Social>

        <Social
  label="TikTok"
  bg="bg-white border border-black/10"
  onClick={() => window.open("https://www.tiktok.com/@galetsovilla", "_blank")}
>
  <img
    src={tiktokLogo}
    alt="TikTok"
    className="h-6 w-6 object-contain"
  />

</Social>


        <Social
  label="Facebook"
  bg="bg-white border border-black/10"
  onClick={() => window.open("https://www.facebook.com/p/Galetso-61576721705314/", "_blank")}
>
  <img src={facebookLogo} alt="Facebook" className="h-6 w-6 object-contain" />
</Social>

      </div>
    </>
  );
}
