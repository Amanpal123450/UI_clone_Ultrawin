import React, { useState } from "react";
import { Users } from "lucide-react";

const tabs = ["CAMPAIGNS", "COMMISSION", "FUNDS", "DAILY REPORT"];

const AffiliateProgram = () => {
  const [activeTab, setActiveTab] = useState("CAMPAIGNS");

  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-4 border border-cyan-500 rounded-2xl">
        <div className="w-9 h-9 flex items-center justify-center rounded-full border border-cyan-400">
          <Users size={18} />
        </div>
        <h2 className="text-xl font-semibold">AFFILIATE PROGRAM</h2>
      </div>

      {/* 🔹 TABS */}
      <div className="flex gap-3 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition
              ${
                activeTab === tab
                  ? "bg-cyan-400 text-black"
                  : "border border-gray-400 text-white"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 🔹 DIVIDER */}
      <div className="h-px bg-gray-600/60 mb-10" />

      {/* 🔹 EMPTY STATE */}
      <div className="flex flex-col items-center justify-center text-center mt-20">

        <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center mb-6">
          <Users size={46} className="text-black" />
        </div>

        <h3 className="text-2xl font-semibold mb-2">
          Affiliate not active
        </h3>

        <p className="text-gray-300 mb-6">
          The affiliate is not active. Please create new.
        </p>

        <button className="bg-teal-500 hover:bg-teal-600 text-black font-semibold px-8 py-3 rounded-full transition">
          Add New
        </button>
      </div>
    </div>
  );
};

export default AffiliateProgram;
