import React from "react";
import { Pin, BarChart3, Ban } from "lucide-react";

const MultiMarketsSection = () => {
  return (
    <div className="flex gap-4 w-full">

      {/* ================= LEFT : MULTI MARKETS ================= */}
      <div className="flex-1 bg-gradient-to-b from-[#0b1528] to-[#071226] rounded-2xl p-4">

        {/* HEADER */}
        <div className="flex items-center gap-2 border border-cyan-400/60 rounded-full px-4 py-2 mb-10">
          <Pin size={16} className="text-white" />
          <span className="font-semibold text-white tracking-wide">
            MULTI MARKETS
          </span>
        </div>

        {/* EMPTY STATE */}
        <div className="flex flex-col items-center justify-center text-center min-h-[280px]">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4">
            <BarChart3 size={40} className="text-black" />
          </div>

          <h3 className="text-xl text-white font-bold mb-1">
            No Market Followed
          </h3>
          <p className="text-sm text-white/70">
            There is currently no multi-market followed.
          </p>
        </div>
      </div>

      {/* ================= RIGHT : BET SLIP ================= */}
      <div className="w-[300px] bg-gradient-to-b from-[#0b1528] to-[#071226] rounded-2xl p-4">

        {/* TABS */}
        <div className="flex mb-8">
          <button className="flex-1 bg-cyan-400 text-black font-semibold py-2 rounded-l-xl">
            BET SLIP
          </button>
          <button className="flex-1 bg-black text-white font-semibold py-2 rounded-r-xl">
            (OPEN BETS) (0)
          </button>
        </div>

        {/* EMPTY STATE */}
        <div className="flex flex-col items-center justify-center text-center min-h-[220px]">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
            <Ban size={28} className="text-white" />
          </div>

          <p className="text-sm text-white/80">
            There is no bet placed till now.
          </p>
        </div>
      </div>

    </div>
  );
};

export default MultiMarketsSection;
