import React, { useState } from "react";
import TrendingGames from "./Trending_Games";
import "../App.css";

const InplayBettingComponent = () => {
  const [activeTab, setActiveTab] = useState("live");
const [activeSport, setActiveSport] = useState("All");

  const liveMatches = [
    {
      id: 1,
      title: "Sri Lanka U19 vs Ireland U19",
      time: "19/01/26, 01:00 PM",
      badges: ["MO", "BM", "F"],
      odds: [
        { value: "1.05", volume: "290K", type: "back" },
        { value: "1.06", volume: "966K", type: "lay" },
        { value: "17.5", volume: "58K", type: "back" },
        { value: "20", volume: "1K", type: "lay" }
      ]
    }
  ];

  const matches = [
 {
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},
{
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},
{
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},
{
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},
{
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},
{
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},
{
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},
{
  type: "league",
  live: true,
  name: "Twenty20 Big Bash",
  badges: ["MO", "BM", "F"],
  odds: [
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
    { locked: true },
  ],
},

];


  return (
    <div className="min-h-screen bg-primary border border-gray-700 text-white p-4">
 

      {/* 🔹 TOP PILLS */}
      <div className="flex gap-3  overflow-x-auto mb-2 scrollbar-hide">
        {[
          "ACT Meteors W v NSW Breakers W",
          "Northern Brave v Central Stags",
          "Perth Scorchers v Sydney Sixers",
          "Melbourne Stars v Hobart Hurricanes",
          "Adelaide Strikers v Brisbane Heat",
          "Sydney Thunder v Melbourne Renegades",
          "Canterbury Kings v Otago Volts",
        ].map((item, i) => (
          <button
            key={i}
            className="bg-cyan-400/90 text-black px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap"
          >
            {item}
          </button>
        ))}
      </div>

           {/* 🔹 SPORTS CATEGORY BAR */}
<div className="flex gap-3 overflow-x-auto scrollbar-hide mb-2">

  {[
    { name: "All", icon: null },
    { name: "Cricket", icon: "🏏" },
    { name: "Football", icon: "⚽" },
    { name: "Tennis", icon: "🎾" },
    { name: "Kabaddi", icon: "🤼" },
    { name: "Basketball", icon: "🏀" },
    { name: "Baseball", icon: "⚾" },
    { name: "Greyhound", icon: "🐕" },
     { name: "Cricket", icon: "🏏" },
    { name: "Football", icon: "⚽" },
    { name: "Tennis", icon: "🎾" },
    { name: "Kabaddi", icon: "🤼" },
     { name: "Tennis", icon: "🎾" },
    { name: "Kabaddi", icon: "🤼" },
    { name: "Basketball", icon: "🏀" },
    { name: "Baseball", icon: "⚾" },
    { name: "Greyhound", icon: "🐕" },
  ].map((sport) => (
    <button
      key={sport.name}
      onClick={() => setActiveSport(sport.name)}
      className={`flex items-center gap-2 px-3 rounded-full text-sm font-semibold whitespace-nowrap border transition
        ${
          activeSport === sport.name
            ? "bg-cyan-400 text-black border-cyan-400"
            : "bg-[#0b1528] text-white border-white/30 hover:border-white"
        }
      `}
    >
      {sport.icon && <span className="text-lg">{sport.icon}</span>}
      {sport.name}
    </button>
  ))}

</div>

      {/* 🔹 MAIN GRID */}
      <div className="flex gap-4">

        {/* ================= LEFT: MATCHES ================= */}
        <div className="space-y-4 w-full">

          {/* HEADER */}
          <div className="flex items-center justify-between bg-[#0b1528] rounded-xl px-4 py-3">
            <h1 className="flex items-center gap-2 font-bold">
              <img
                src="https://res.cloudinary.com/dknrega1a/image/upload/v1768482929/a646b9bbeb3395f2fdcd2e91d8003802d2e7c133_eyps4d.png"
                className="w-6 h-6"
                alt="cricket"
              />
              CRICKET
            </h1>

            <div className="flex gap-2">
              {["live", "virtual", "upcoming"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border ${
                    activeTab === tab
                      ? "border-cyan-400 text-cyan-400"
                      : "border-zinc-600 text-zinc-400"
                  }`}
                >
                  + {tab.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* MATCH LIST */}
          {/* MATCH LIST */}
<div className="space-y-2">
  {matches.map((item, i) => (
    <MatchRow key={i} item={item} />
  ))}
</div>

        </div>

        {/* ================= RIGHT: TRENDING ================= */}
        <div className="hidden lg:block">
          <div className="rounded-xl sticky top-4">
            <TrendingGames />
          </div>
        </div>
      </div>

      {/* 🔹 MOBILE TRENDING */}
      <div className="block lg:hidden mt-6">
        <TrendingGames />
      </div>
    </div>
  );
};

const MatchRow = ({ item }) => {
  return (
    <div className="bg-primary rounded-xl px-2 py-1 flex items-center gap-4">
      
      {/* LEFT */}
      <div className="min-w-[190px]">
        <div className="flex items-center gap-2">
          {item.live && (
            <span className="bg-red-600 text-xs px-2 py-0.5 rounded">
              LIVE
            </span>
          )}
          <h3 className="font-semibold text-sm">
            {item.type === "league" ? item.name : item.teams}
          </h3>
        </div>

        {item.time && (
          <p className="text-xs text-zinc-400">{item.time}</p>
        )}
      </div>

      {/* BADGES */}
      <div className="flex gap-1">
        {item.badges.map((b, i) => (
          <span
            key={i}
            className="w-7 h-7 bg-cyan-600 text-[10px] rounded-full flex items-center justify-center"
          >
            {b}
          </span>
        ))}
      </div>

      {/* ODDS */}
      <div className="flex gap-2 ml-auto">
        {(item.odds ?? []).map((odd, i) =>
          odd.locked ? (
            <div
              key={i}
              className="w-[50px] h-[30px] rounded-full bg-slate-500/40 flex items-center justify-center text-sm"
            >
              🔒
            </div>
          ) : (
            <div
              key={i}
              className={`w-[70px] h-[38px] rounded-full flex flex-col items-center justify-center ${
                odd.color === "blue"
                  ? "bg-blue-500/20 text-blue-300"
                  : "bg-pink-500/20 text-pink-300"
              }`}
            >
              <span className="font-semibold text-sm">{odd.value}</span>
              <span className="text-[10px] opacity-70">{odd.volume}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
};



export default InplayBettingComponent;
