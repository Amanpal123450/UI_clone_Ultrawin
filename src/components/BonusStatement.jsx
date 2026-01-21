import React from "react";
import { CalendarDays, Gift } from "lucide-react";

const BonusStatement = () => {
  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
          <Gift size={18} className="text-black" />
        </div>
        <h2 className="text-xl font-semibold">BONUS STATEMENT</h2>
      </div>

      {/* 🔹 DATE FILTER BAR */}
      <div className="bg-[#1b2b44] rounded-full px-5 py-3 flex items-center justify-end gap-4 mb-6">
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

      {/* 🔹 TABLE WRAPPER (Horizontal Scroll) */}
      <div className="overflow-x-auto">

        {/* 🔹 TABLE HEADER */}
        <div className="min-w-[1200px] bg-[#06162b] rounded-full px-4 py-3 grid grid-cols-9 text-sm font-semibold text-gray-200">
          <span>BONUS TYPE</span>
          <span>APPROVAL REQ.</span>
          <span>AWARDED DATE</span>
          <span>AWARDED AMT.</span>
          <span>TURNOVER</span>
          <span>INSTALLMENTS</span>
          <span>REDEEMED AMT.</span>
          <span>STATUS</span>
          <span>LAST REDEEMED DATE</span>
        </div>

        {/* 🔹 EMPTY STATE ROW */}
        <div className="min-w-[1200px] mt-4 bg-[#1b2b44] rounded-full py-4 text-center text-gray-300">
          No data found
        </div>
      </div>

    </div>
  );
};

export default BonusStatement;
