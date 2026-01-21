import React from "react";
import { CalendarDays, FileText } from "lucide-react";

const filters = [
  "All",
  "Cricket",
  "Football",
  "Tennis",
  "Binary",
  "Politics",
  "Kabaddi",
];

const MyBets = () => {
  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-cyan-500">
          <FileText size={18} />
        </div>
        <h2 className="text-xl font-semibold">MY BETS</h2>
      </div>

      {/* 🔹 FILTER BAR */}
      <div className="bg-[#0c1c33] rounded-full p-3 flex flex-wrap gap-3 items-center justify-between mb-4">

        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-300">Bet Status</span>
          <select className="bg-[#132a4a] px-4 py-2 rounded-full outline-none">
            <option>Open</option>
            <option>Settled</option>
          </select>
        </div>

        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-300">Select Games</span>
          <select className="bg-[#132a4a] px-4 py-2 rounded-full outline-none">
            <option>Sports</option>
          </select>
        </div>

        <div className="flex gap-3 items-center">
          <div className="flex items-center gap-2 bg-[#132a4a] px-4 py-2 rounded-full">
            <span>13/01/2026</span>
            <CalendarDays size={16} />
          </div>
          <span className="text-sm">To</span>
          <div className="flex items-center gap-2 bg-[#132a4a] px-4 py-2 rounded-full">
            <span>20/01/2026</span>
            <CalendarDays size={16} />
          </div>
        </div>
      </div>

      {/* 🔹 SPORTS FILTER TABS */}
      <div className="flex gap-3 overflow-x-auto mb-4">
        {filters.map((item, i) => (
          <button
            key={i}
            className={`px-6 py-2 rounded-full border whitespace-nowrap
              ${
                item === "All"
                  ? "bg-cyan-400 text-black font-semibold"
                  : "border-gray-400 text-white"
              }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* 🔹 TABLE HEADER */}
      <div className="bg-[#06162b] rounded-full px-4 h-10 grid grid-cols-9 text-sm font-semibold text-gray-200 border border-cyan-500">
  
  <span className="flex items-center justify-center border-r border-cyan-500 pr-2">
    PLACE DATE
    <span className="ml-1 text-xs">↓</span>
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    EVENT NAME
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    MARKET
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    BET ON
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    BET TYPE
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    ODDS
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    AMOUNT
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    RESULT
  </span>

  <span className="flex items-center justify-center">
    WINNINGS
  </span>

</div>


      {/* 🔹 EMPTY STATE */}
      <div className="mt-6 bg-[#1b2b44] rounded-full py-4 text-center text-gray-300">
        No Bets Found
      </div>
    </div>
  );
};

export default MyBets;
