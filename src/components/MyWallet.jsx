import React from "react";
import { CalendarDays, Wallet } from "lucide-react";

const MyWallet = () => {
  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-full border border-cyan-400">
            <Wallet size={18} />
          </div>
          <h2 className="text-xl font-semibold">MY WALLET</h2>
        </div>

        <div className="text-cyan-400 font-semibold tracking-wider">
          AVAILABLE BALANCE: 0.00
        </div>
      </div>

      {/* 🔹 DATE FILTER */}
      <div className="bg-[#1b2b44] rounded-full px-6 py-3 flex items-center justify-end gap-4 mb-4">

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

      {/* 🔹 TABLE HEADER */}
      <div className="bg-[#06162b] h-10 rounded-xl grid grid-cols-5 text-sm font-semibold text-gray-200 border border-cyan-500">

  <span className="flex items-center justify-center border-r border-cyan-500">
    DATE
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    TRANSACTION
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    CREDIT / DEBIT
  </span>

  <span className="flex items-center justify-center border-r border-cyan-500">
    BALANCE
  </span>

  <span className="flex items-center justify-center">
    DESCRIPTION
  </span>

</div>

      {/* 🔹 EMPTY STATE */}
      <div className="mt-6 bg-[#1b2b44] rounded-full py-4 text-center text-gray-300">
        You don't have any transactions
      </div>
    </div>
  );
};

export default MyWallet;
