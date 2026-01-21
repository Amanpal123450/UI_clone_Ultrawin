import React, { useState } from "react";
import { Settings, Plus, Minus } from "lucide-react";

const initialStakes = [
  { label: 100, value: 100 },
  { label: 200, value: 200 },
  { label: 500, value: 500 },
  { label: 1000, value: 1000 },
  { label: 2000, value: 2000 },
  { label: 5000, value: 5000 },
];

const StakeSettings = () => {
  const [stakes, setStakes] = useState(initialStakes);

  const updateValue = (index, delta) => {
    setStakes((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, value: Math.max(0, item.value + delta) }
          : item
      )
    );
  };

  const updateLabel = (index, val) => {
    setStakes((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, label: val } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
            <Settings size={18} className="text-black" />
          </div>
          <h2 className="text-xl font-semibold">STAKE SETTINGS</h2>
        </div>

        <button className="bg-cyan-400 hover:bg-cyan-500 text-black font-semibold px-6 py-2 rounded-full">
          Save
        </button>
      </div>

      {/* 🔹 SUBTITLE */}
      <div className="bg-[#1b2b44] rounded-full px-6 py-3 mb-6 text-gray-200">
        Change your input variable and label setting:
      </div>

      {/* 🔹 STAKE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stakes.map((stake, index) => (
          <div
            key={index}
            className="bg-[#22324a] rounded-2xl p-6"
          >
            {/* Button Label */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-medium">Button Label</span>
              <input
                type="number"
                value={stake.label}
                onChange={(e) => updateLabel(index, Number(e.target.value))}
                className="bg-white text-black px-6 py-3 rounded-full w-[220px] text-center text-lg outline-none"
              />
            </div>

            {/* Input Value */}
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium">Input Value</span>

              <div className="bg-white rounded-full flex items-center px-2 py-1 w-[220px] justify-between">
                <button
                  onClick={() => updateValue(index, +10)}
                  className="bg-cyan-400 hover:bg-cyan-500 p-2 rounded-full text-black"
                >
                  <Plus size={20} />
                </button>

                <span className="text-black text-lg font-semibold">
                  {stake.value}
                </span>

                <button
                  onClick={() => updateValue(index, -10)}
                  className="bg-cyan-400 hover:bg-cyan-500 p-2 rounded-full text-black"
                >
                  <Minus size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default StakeSettings;
