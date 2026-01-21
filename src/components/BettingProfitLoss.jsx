import React from "react";
import { CalendarDays, TrendingUp } from "lucide-react";

const BettingProfitLoss = () => {
  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
          <TrendingUp size={18} className="text-black" />
        </div>
        <h2 className="text-xl font-semibold">BETTING PROFIT & LOSS</h2>
      </div>

      {/* 🔹 FILTER BAR */}
      <div className="bg-[#1b2b44] rounded-full px-5 py-3 flex flex-wrap items-center gap-4 mb-6">

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-300">Statement Type</span>
          <select className="bg-[#132a4a] px-4 py-2 rounded-full outline-none">
            <option>Main Profit and Loss</option>
            <option>Commission</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-300">Select Games</span>
          <select className="bg-[#132a4a] px-4 py-2 rounded-full outline-none">
            <option>Sports</option>
          </select>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <span className="text-sm text-gray-300">From</span>
          <div className="flex items-center gap-2 bg-[#132a4a] px-4 py-2 rounded-full">
            <span>13/01/2026</span>
            <CalendarDays size={16} />
          </div>

          <span className="text-sm text-gray-300">To</span>
          <div className="flex items-center gap-2 bg-[#132a4a] px-4 py-2 rounded-full">
            <span>20/01/2026</span>
            <CalendarDays size={16} />
          </div>
        </div>
      </div>

      {/* 🔹 TABLE HEADER */}
      <div className="bg-[#06162b] rounded-full px-4 py-3 grid grid-cols-5 text-sm font-semibold text-gray-200">
        <span>MARKET</span>
        <span>START TIME</span>
        <span>SETTLED TIME</span>
        <span>COMM.</span>
        <span>NET WIN</span>
      </div>

      {/* 🔹 EMPTY STATE */}
      <div className="mt-6 bg-[#1b2b44] rounded-full py-4 text-center text-gray-300">
        No records available.
      </div>

    </div>
  );
};

export default BettingProfitLoss;
