import React from "react";

const games = [
  { title: "Amar Akbar Anthony", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819800/ttp_c83fy7.webp" },
  { title: "Dream Wheel", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819794/5c_yljhxa.webp" },
  { title: "Super Over", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819793/dt1d_ynk6k4.webp" },
  { title: "Andar Bahar", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819787/32c_utuueg.webp" },
  { title: "Baccarat", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819786/MAC88-TPTT2101_xgxkpw.webp" },
  { title: "Jackpot Fishing", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819773/MAC88-YA3101_mfgjnu.webp" },
  { title: "Royal Fishing", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819773/dream_wheel_csrs1d.webp" },
  { title: "Mega Fishing", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819794/5c_yljhxa.webp" },
  { title: "Ali Baba", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819793/dt1d_ynk6k4.webp" },
  { title: "Bonus Hunter", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819787/32c_utuueg.webp" },
];

const TrendingGames = () => {
  return (
    <div className="w-[200px] bg-primary border border-white rounded-xl p-3">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-sm">
          Trending Games
        </h3>
        <button className="text-cyan-400 text-xs font-medium">
          See more ›
        </button>
      </div>

      {/* GAMES GRID */}
      <div className="grid grid-cols-3 gap-1">
        {games.map((game, index) => (
          <div
            key={index}
            className="rounded-lg overflow-hidden w-[50px] h-[60px]"
          >
            <img
              src={game.img}
              alt={game.title}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingGames;
