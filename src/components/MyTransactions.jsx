import React from "react";
import { CalendarDays, FileText, MessageCircle } from "lucide-react";

const MyTransactions = () => {
  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
            <FileText size={18} className="text-black" />
          </div>
          <h2 className="text-xl font-semibold">MY TRANSACTIONS</h2>
        </div>

        {/* WhatsApp Button */}
        <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full font-semibold">
          <MessageCircle size={18} />
          Payment Related Queries
        </button>
      </div>

      {/* 🔹 FILTER BAR */}
      <div className="bg-[#1b2b44] rounded-full px-5 py-3 flex flex-wrap items-center gap-4 mb-6">

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-300">Transaction Type</span>
          <select className="bg-[#132a4a] px-5 py-2 rounded-full outline-none">
            <option>All</option>
            <option>Deposit</option>
            <option>Withdraw</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-300">Transaction Status</span>
          <select className="bg-[#132a4a] px-5 py-2 rounded-full outline-none">
            <option>All</option>
            <option>Approved</option>
            <option>Pending</option>
            <option>Rejected</option>
          </select>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <span className="text-sm text-gray-300">From</span>
          <div className="flex items-center gap-2 bg-[#132a4a] px-4 py-2 rounded-full">
            <span>17/01/2026</span>
            <CalendarDays size={16} />
          </div>

          <span className="text-sm text-gray-300">To</span>
          <div className="flex items-center gap-2 bg-[#132a4a] px-4 py-2 rounded-full">
            <span>20/01/2026</span>
            <CalendarDays size={16} />
          </div>
        </div>
      </div>

      {/* 🔹 TABLE (Horizontal Scroll like screenshot) */}
      <div className="overflow-x-auto">

        {/* TABLE HEADER */}
        <div className="min-w-[1400px] bg-[#06162b] rounded-full px-4 py-3 grid grid-cols-8 text-sm font-semibold text-gray-200">
          <span>TRANSACTION TIME</span>
          <span>TRANSACTION ID</span>
          <span>TRANSACTION TYPE</span>
          <span>AMOUNT</span>
          <span>APPROVED AMOUNT</span>
          <span>TRANSACTION STATUS</span>
          <span>NOTES</span>
          <span>PAYMENT METHOD</span>
        </div>

        {/* EMPTY STATE */}
        <div className="min-w-[1400px] mt-4 bg-[#1b2b44] rounded-full py-4 text-center text-gray-300">
          No data found
        </div>
      </div>

    </div>
  );
};

export default MyTransactions;
