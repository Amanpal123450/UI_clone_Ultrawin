import React, { useState } from "react";
import { X } from "lucide-react";
import {
  Gift,
  Ticket,
  Wallet,
  Users,
  TrendingUp,
  History,
  FileText,
  BadgePercent,
  ArrowDownUp,
  Receipt,
  Settings,
  BookOpen,
  User,
  ShieldCheck,
  Languages,
  Moon,
  FileCheck,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";

const cricketLeagues = [
  "CWI T20 Blaze",
  "International Twenty20 Matches",
  "SA20",
  "Simulated Reality League / Big Bash League SRL",
  "Super Smash T20",
  "Simulated Reality League / Pakistan Super League SRL",
  "ICC U19 World Cup",
  "Simulated Reality League / T20 International SRL",
  "One Day Internationals",
  "Simulated Reality League / Premier League SRL",
  "Australia NCL Women",
  "Simulated Reality League / Caribbean Premier League SRL",
  "Simulated Reality League / Super Smash SRL",
  "Bangladesh Premier League",
  "Simulated Reality League / SA T20 League SRL",
  "Womens Super Smash T20",
  "Other",
  "Twenty20 Big Bash",
  "Women's Premier League",
];

const footballLeagues = [
  "Turkiye / 1. Lig",
  "Turkiye / Super Lig",
  "South African Premier Division",
  "Netherlands / Eerste Divisie",
  "Tanzania / Premier League",
  "Gambian GFA League 1st Division",
  "Nigeria / Premier League",
  "International Clubs / Club Friendly Games",
  "Dutch Eerste Divisie",
  "Tunisian Ligue Professionelle 1",
  "United Arab Emirates / Arabian Gulf League",
  "Kuwaiti Crown Prince Cup",
  "Indonesia / Championship",
  "Spanish La Liga",
  "Kuwait / Crown Prince Cup",
  "Portuguese U23",
  "Portuguese Segunda Liga",
  "Turkish Super League",
  "English Premier League 2 - Div 1",
  "Israeli National League",
  "Cypriot 1st Division",
  "Icelandic Reykjavik Cup",
  "Other Competitions Soccer",
  "Albania / Kategoria Superiore",
  "Greek Super League",
  "Israel / National League",
  "Turkish 1 Lig",
  "Albanian Superliga",
  "Israeli Premier League",
  "England Amateur / U21 Premier League 2",
  "Kenya / Premier League",
  "Portugal / U23 Liga Revelacao",
  "Portugal / Liga Portugal 2",
  "South Africa / Premiership",
  "Spanish Segunda Division",
  "Saudi Arabia / Second Division",
  "United Arab Emirates / U23 Pro League",
  "Turkiye Amateur / U19 PAF Ligi",
  "Malaysia / Piala Malaysia",
  "Italy / Serie A",
  "Romanian Liga I",
  "Greece / Super League",
  "Qatar / QSL Cup",
  "Qatari Stars Cup",
  "Tunisia / Ligue 1",
  "Iraq / Stars League",
  "English Premier League",
  "UEFA Champions League",
  "UAE Arabian Gulf League",
  "Italian Serie A",
];

const tennisLeagues = [
  "Soma Bay Challenger 2026",
  "ATP / Australian Open Men Singles",
  "UTR Women / UTR Carvoeiro W02",
  "UTR Carvoeiro M02",
  "Challenger / ATP Challenger Soma Bay, Egypt Men Singles",
  "UTR Men / UTR Newport Beach M02",
  "Challenger / ATP Challenger Itajai, Brazil Men Singles",
  "Challenger / ATP Challenger Oeiras 1, Portugal Men Singles",
  "Men's Australian Open 2026",
  "UTR Men / UTR Trnava M01",
  "UTR Men / UTR PTT Bonita Springs Men +H 01",
  "Oeiras Challenger 2026",
  "UTR Belgrade W01",
  "UTR Carvoeiro W01",
  "Itajai Challenger 2026",
  "Virtual Tennis In-Play / Virtual Tennis In-Play",
  "UTR Men / UTR Carvoeiro M01",
];
const basketballLeagues = [
  "Chinese Taipei / P League",
  "Qatar / QBL",
  "Romania / Liga Nationala",
  "International / Liga ABA",
  "Australia / WNBL",
  "USA / NBA",
  "China / CBA",
  "Bulgaria / NBL",
  "Serbia / KLS",
  "Argentina / LNB",
  "Israel / WBL, Women",
  "Brazil / NBB",
  "Romania / LNB, Women",
  "Czech Republic / Cesky Pohar",
  "Uruguay / LUB",
  "Argentina / Liga Femenina, Women",
  "International / Champions League Americas",
  "China / NBL",
  "China / WCBA",
  "Greece / Elite League",
  "Lithuania / NKL",
  "International / WASL Gulf League",
  "Slovenia / 1. A SKL",
  "Argentina / Liga Argentina",
  "Israel / Super League",
];
const languageOptions = [
  { label: "English", code: "EN" },
  { label: "Hindi", code: "HIN" },
  { label: "Telugu", code: "TEL" },
  { label: "Gujarati", code: "GUJ" },
  { label: "Tamil", code: "TAM" },
  { label: "Kannada", code: "KAN" },
  { label: "Bengali", code: "BEN" },
  { label: "Malayalam", code: "MAL" },
  { label: "Marathi", code: "MAR" },
  { label: "Punjabi", code: "PUN" },
  { label: "Odia", code: "ODIA" },
  { label: "Assamese", code: "ASSM" },
];



const sportLeaguesMap = {
  Cricket: cricketLeagues,
  Football: footballLeagues,
    Tennis: tennisLeagues,
    Basketball: basketballLeagues,
    Language: languageOptions,

};



const sportsMenu = [
  { name: "Cricket", icon: "https://cdn-icons-png.flaticon.com/512/2158/2158416.png" },
  { name: "Football", icon: "https://cdn-icons-png.flaticon.com/512/1165/1165187.png" },
  { name: "Tennis", icon: "https://cdn-icons-png.flaticon.com/512/5029/5029129.png" },
  { name: "Kabaddi", icon: "https://cdn-icons-png.flaticon.com/512/857/857418.png" },
  { name: "Basketball", icon: "https://cdn-icons-png.flaticon.com/512/1165/1165188.png" },
  { name: "Baseball", icon: "https://cdn-icons-png.flaticon.com/512/2158/2158413.png" },
  { name: "GreyHound", icon: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
  { name: "Horse race", icon: "https://cdn-icons-png.flaticon.com/512/1998/1998610.png" },
  { name: "Volleyball", icon: "https://cdn-icons-png.flaticon.com/512/1165/1165191.png" },
  { name: "Darts", icon: "https://cdn-icons-png.flaticon.com/512/814/814513.png" },
  { name: "Futsal", icon: "https://cdn-icons-png.flaticon.com/512/861/861512.png" },
  { name: "Table Tennis", icon: "https://cdn-icons-png.flaticon.com/512/5029/5029116.png" },
  { name: "Binary", icon: "https://cdn-icons-png.flaticon.com/512/2092/2092663.png" },
  { name: "Politics", icon: "https://cdn-icons-png.flaticon.com/512/1975/1975641.png" },
  { name: "Ice Hockey", icon: "https://cdn-icons-png.flaticon.com/512/3123/3123732.png" },
  { name: "MMA", icon: "https://cdn-icons-png.flaticon.com/512/3048/3048395.png" },
  { name: "Rugby", icon: "https://cdn-icons-png.flaticon.com/512/2158/2158406.png" },
  { name: "Multi Markets", icon: "https://cdn-icons-png.flaticon.com/512/1256/1256650.png" },
];


export const otherMenu = [
  { name: "Promotions", icon: Gift, path: "/promotions" },
  { name: "My Bets", icon: Ticket, path: "/mybets" },
  { name: "My Wallet", icon: Wallet, path: "/mywallet" },
  { name: "Affiliate Program", icon: Users, path: "/affiliate" },
  { name: "Betting Profit & Loss", icon: TrendingUp, path: "/betting-profit-loss" },
  { name: "Turnover History", icon: History, path: "/turnover-history" },
  { name: "Account Statement", icon: FileText, path: "/account-statement" },
  { name: "Bonus Statement", icon: BadgePercent, path: "/bonus-statement" },
  { name: "Deposit Turnover", icon: ArrowDownUp, path: "/deposit-turnover" },
  { name: "My Transaction", icon: Receipt, path: "/my-transactions" },
  { name: "Stake Settings", icon: Settings, path: "/stake-settings" },
  { name: "Game Rules", icon: BookOpen, path: "/game-rules" },
  { name: "My Profile", icon: User, path: "/my-profile" },
  { name: "2FA", icon: ShieldCheck, path: "/2fa" },
  { name: "Language : EN", icon: Languages, path: "/language" },
  { name: "Theme", icon: Moon, path: "/theme" },
];



const securityMenu = [
  { name: "Terms & Policy", icon: FileCheck },
  { name: "Logout", icon: LogOut },
];



const Sidebar = ({ open, setOpen }) => {

 

      
  return (
    <>
      {/* MOBILE OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

      {/* MOBILE SIDEBAR (OVERLAY) */}
      <div
        className={`
          fixed z-50 md:hidden
          w-55 h-screen bg-white text-black
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <SidebarContent setOpen={setOpen} />
      </div>

      {/* DESKTOP SIDEBAR (LAYOUT COLUMN) */}
      <div className="hidden md:block w-55 h-screen sticky top-0 bg-white text-black overflow-y-auto">
        <SidebarContent />
      </div>
    </>
  );
};


const SidebarContent = ({ setOpen }) => {
    const [openSport, setOpenSport] = useState(null);
     const [openLanguage, setOpenLanguage] = useState(false);
const [selectedLang, setSelectedLang] = useState("EN");
  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="p-4 text-xl font-bold border-b header-dark bg-[var(--color-navbar-bg)] border-gray-700 flex items-center justify-between text-white">
        ULTRAWIN
        {setOpen && (
          <button onClick={() => setOpen(false)} className="md:hidden">
            <X size={20} />
          </button>
        )}
      </div>

      {/* SPORTS MENU */}
  <ul className="p-3 space-y-2">
  {sportsMenu.map((item, i) => {
    const hasDropdown = !!sportLeaguesMap[item.name];
    const isOpen = openSport === item.name;

    return (
      <li key={i}>
        {/* MAIN SPORT */}
      <Link to="/cricket"><div
          onClick={() =>
            hasDropdown
              ? setOpenSport(isOpen ? null : item.name)
              : null
          }
          className={`flex items-center gap-3 rounded cursor-pointer
            ${hasDropdown ? "hover:bg-gray-100" : ""}
          `}
        >
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center">
            <img src={item.icon} className="w-5 h-5" />
          </div>

          <span className="flex-1 text-[13px]">{item.name}</span>

          {/* Arrow */}
          {hasDropdown && (
            <span
              className={`text-xs transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          )}
        </div>

        </Link>

        {/* DROPDOWN */}
       {hasDropdown && isOpen && (
  <ul className="ml-3 mt-2 space-y-1">
    {sportLeaguesMap[item.name].map((league, idx) => (
    <Link to="/notfound"><li
        key={idx}
        className="text-[12px] font-medium text-gray-700 py-1 px-2 rounded hover:bg-gray-100 cursor-pointer"
      >
        {league}
      </li></Link>
    ))}
  </ul>
)}

      </li>
    );
  })}
</ul>


      {/* OTHER MENU */}
      <div className="mt-4 text-xs text-gray-400 tracking-widest">
        OTHER MENU
      </div>
     <ul className="p-3 space-y-2">
  {otherMenu.map((item, i) => {
  const Icon = item.icon;
  const isLanguage = item.name.startsWith("Language");

  return (
    <li key={i}>
      {/* LANGUAGE DROPDOWN */}
      {isLanguage ? (
        <>
          <div
            onClick={() => setOpenLanguage(!openLanguage)}
            className="flex items-center gap-3 rounded-lg
                       hover:bg-gray-100 cursor-pointer"
          >
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Icon size={18} className="text-white" />
            </div>

            <span className="text-sm flex-1">
              Language : {selectedLang}
            </span>

            <span
              className={`text-xs transition-transform ${
                openLanguage ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </div>

          {/* LANGUAGE OPTIONS */}
          {openLanguage && (
            <ul className="ml-10 mt-1 space-y-1">
              {languageOptions.map((lang, idx) => (
                <li
                  key={idx}
                  onClick={() => {
                    setSelectedLang(lang.code);
                    setOpenLanguage(false);
                  }}
                  className="text-[12px] text-gray-700 px-2 py-1 rounded
                             hover:bg-gray-100 cursor-pointer"
                >
                  {lang.label} ({lang.code})
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        /* NORMAL MENU ITEMS */
        <Link
          to={item.path}
          className="flex items-center gap-3 rounded-lg
                     hover:bg-gray-100 transition"
        >
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Icon size={18} className="text-white" />
          </div>
          <span className="text-sm">{item.name}</span>
        </Link>
      )}
    </li>
  );
})}

</ul>


      {/* SECURITY */}
      <div className="px-4 mt-4 text-xs text-gray-400 tracking-widest">
        SECURITY & LOGOUT
      </div>
      <ul className="p-3 space-y-2">
        {securityMenu.map((item, i) => {
          const Icon = item.icon;
          return (
            <li key={i} className="flex items-center gap-3 px-3">
              <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center">
                <Icon size={18} className="text-white" />
              </div>
              <span>{item.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};


export default Sidebar;
