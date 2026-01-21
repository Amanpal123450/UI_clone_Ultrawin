import React, { useState } from "react";
import {
  Flame,
  Plane,
  Bomb,
  Palette,
  Target,
  Drumstick,
  Layers,
  Spade,
  Ticket,
  Crown,
  Building2,
} from "lucide-react";



const categories = [
  "ALL",
  "RECENT",
  "MAC88 LIVE",
  "MAC88 LIVE PREDICTION",
  "MAC88 FUN GAMES",
  "MAC88 VIRTUALS",
  "COLOR AND CHICKEN GAMES",
  "COCK FIGHT",
];

const gameTypes = [
  { name: "Dragon Tiger", icon: Flame },
  { name: "Aviator", icon: Plane },
  { name: "Mines", icon: Bomb },
  { name: "Color Game", icon: Palette },
  { name: "Color Prediction", icon: Target },
  { name: "Chicken Games", icon: Drumstick },
  { name: "Andar Bahar", icon: Layers },
  { name: "Teenpatti", icon: Spade },
  { name: "Lottery", icon: Ticket },
  { name: "Live Poker", icon: Crown },
  { name: "Live Lobby", icon: Building2 },
];


const games = [
  // 🔹 NEW IMAGES
  {
    title: "Lightning Dragon Tiger",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894107/ldt_ocpxm7.png",
  },
  {
    title: "Dragon Tiger One Day",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894106/dt_1day_m6q7re.webp",
  },
  {
    title: "Virtual 20-20 DTL",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894106/vr_2020_dtl_imxu1o.webp",
  },
  {
    title: "Dragon Tiger MAC88",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894106/dt_mac88_mjzwbf.webp",
  },
  {
    title: "DTL 20-20",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894106/dtl_20_20_nhjah3.webp",
  },

   {
    title: "Dragon Tiger",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894106/aes_dragon_tiger_nqgjzd.webp",
  },
  {
    title: "Dragon Tiger 2",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894106/dt2_wtlrdx.webp",
  },
  {
    title: "Dragon Tiger Lion",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894105/asg_dragontiger_fbdeyj.webp",
  },
  {
    title: "20-20 DTL",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894105/jili_dragon___tiger_idiswn.webp",
  },
  {
    title: "Lightning Dragon Tiger",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894105/dt1d_2_res1e8.webp",
  },
  {
    title: "Dragon Tiger One Day",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894105/dragon_tiger_2_snvvof.webp",
  },
  {
    title: "Virtual 20-20 DTL",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768894105/asg_dragontigerd60-thumb_bw6tnr.webp",
  },
  {
    title: "Dragon Tiger",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819800/ttp_c83fy7.webp",
  },
  {
    title: "Dragon Tiger 2",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819794/5c_yljhxa.webp",
  },
  {
    title: "Dragon Tiger Lion",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819793/dt1d_ynk6k4.webp",
  },
  {
    title: "20-20 DTL",
    img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819787/32c_utuueg.webp",
  },


];


const CasinoSection = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");

  return (
    <div className="bg-primary text-white p-2 rounded-xl  ">

      {/* 🔹 HEADER */}
      <div className="flex items-center justify-between bg-[#06132a] rounded-full p-1 mb-2 border border-cyan-500">
        <h2 className="font-bold text-lg">🎰 CASINO</h2>

        <div className="relative">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search games"
            className="bg-[#020617] border border-cyan-500/40 rounded-full p-1 text-sm outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2 top-1 text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 🔹 CATEGORY TABS */}
      <div className="flex overflow-x-auto scrollbar-hide mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 border text-sm font-semibold whitespace-nowrap
              ${
                activeCategory === cat
                  ? "bg-cyan-400 text-black"
                  : "bg-white text-black border-gray-300"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🔹 GAME TYPES */}
    {/* 🔹 CATEGORY TABS */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-6">
  {gameTypes.map((g) => {
    const Icon = g.icon;
    return (
      <div
        key={g.name}
        className="min-w-[76px] bg-[#0b1528] rounded-[10px] py-1
                   flex flex-col items-center justify-center
                   hover:border-cyan-400 transition cursor-pointer border border-white"
      >
        <Icon className="w-7 h-7 text-white mb-1" />
        <p className="text-[10px] text-center">{g.name}</p>
      </div>
    );
  })}
</div>


      {/* 🔹 GAME GRID */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {games
          .filter((g) =>
            g.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((game, i) => (
            <div
              key={i}
              className="overflow-hidden bg-[#0b1528] hover:scale-[1.03] transition cursor-pointer"
            >
              <img
                src={game.img}
                alt={game.title}
                className="w-full h-[100px] object-cover"
              />
            
            </div>
          ))}
      </div>
    </div>
  );
};

export default CasinoSection;
