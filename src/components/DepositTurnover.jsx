import React from "react";
import { CalendarDays, RotateCw } from "lucide-react";

const DepositTurnover = () => {
  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
          <RotateCw size={18} className="text-black" />
        </div>
        <h2 className="text-xl font-semibold">DEPOSIT TURNOVER</h2>
      </div>

      {/* 🔹 FILTER BAR */}
      <div className="bg-[#1b2b44] rounded-full px-5 py-3 flex flex-wrap items-center gap-4 mb-6">

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-300">Transaction Type</span>
          <select className="bg-[#132a4a] px-5 py-2 rounded-full outline-none">
            <option>AWARDED</option>
            <option>REDEEMED</option>
            <option>EXPIRED</option>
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
      <div className="bg-[#06162b] rounded-full px-4 py-3 grid grid-cols-7 text-sm font-semibold text-gray-200">
        <span>TRANSACTION TIME</span>
        <span>AMOUNT</span>
        <span>CASHABLE AMOUNT</span>
        <span>TURNOVER</span>
        <span>STATUS</span>
        <span>REDEEMED DATE</span>
        <span>UPDATE TIME</span>
      </div>

      {/* 🔹 EMPTY STATE */}
      <div className="mt-6 bg-[#1b2b44] rounded-full py-4 text-center text-gray-300">
        No data found
      </div>

    </div>
  );
};

export default DepositTurnover;
