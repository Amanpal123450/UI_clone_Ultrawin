import React, { useEffect, useRef } from "react";

/* =======================
   🔹 DATA
======================= */

const recommendedGames = [
  { title: "Amar Akbar Anthony", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819800/ttp_c83fy7.webp" },
  { title: "Dream Wheel", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819794/5c_yljhxa.webp" },
  { title: "Super Over", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819793/dt1d_ynk6k4.webp" },
  { title: "Andar Bahar", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819787/32c_utuueg.webp" },
  { title: "Baccarat", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819786/MAC88-TPTT2101_xgxkpw.webp" },
];

const slotGames = [
  { title: "Jackpot Fishing", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819773/MAC88-YA3101_mfgjnu.webp" },
  { title: "Royal Fishing", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819773/dream_wheel_csrs1d.webp" },
  { title: "Mega Fishing", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819794/5c_yljhxa.webp" },
  { title: "Ali Baba", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819793/dt1d_ynk6k4.webp" },
  { title: "Bonus Hunter", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819787/32c_utuueg.webp" },
];

const liveCasinoGames = [
  { title: "Dragon Tiger", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819800/ttp_c83fy7.webp" },
  { title: "Lightning Dice", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819794/5c_yljhxa.webp" },
  { title: "Marble Race", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819793/dt1d_ynk6k4.webp" },
  { title: "Red Door Roulette", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819787/32c_utuueg.webp" },
  { title: "Speed Baccarat", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768819786/MAC88-TPTT2101_xgxkpw.webp" },
];

/* =======================
   🔁 INFINITE ROW
======================= */

// import React, { useEffect, useRef } from "react";

const InfiniteRow = ({ title, games, cardWidth, cardHeight }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // width of one full games set
    const singleSetWidth = el.scrollWidth / 3;

    // 👉 start from middle set
    el.scrollLeft = singleSetWidth;

    const onScroll = () => {
      // 👉 RIGHT end crossed
      if (el.scrollLeft >= singleSetWidth * 2) {
        el.scrollLeft -= singleSetWidth;
      }

      // 👉 LEFT end crossed
      if (el.scrollLeft <= singleSetWidth) {
        el.scrollLeft += singleSetWidth;
      }
    };

    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="py-2">
      <h2 className="text-3xl font-extrabold text-white">{title}</h2>

      <div className="relative mt-2 mb-6">
        <div className="h-1 w-16 bg-cyan-400 rounded-full" />
        <div className="absolute top-[2px] h-[2px] w-full bg-cyan-400/70" />
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-hide"
      >
        {[...games, ...games, ...games].map((game, i) => (
          <div
            key={i}
            style={{ width: cardWidth, height: cardHeight }}
            className="flex-shrink-0 rounded overflow-hidden bg-[#0B1220]"
          >
            <img
              src={game.img}
              alt={game.title}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};



/* =======================
   📦 MAIN EXPORT
======================= */

const InfiniteGameRow = () => {
  return (
    <>
      <InfiniteRow
        title="LIVE CASINO GAMES"
        games={liveCasinoGames}
        cardWidth={140}
        cardHeight={170}
      />

      <InfiniteRow
        title="SLOTS"
        games={slotGames}
        cardWidth={140}
        cardHeight={170}
      />

      <InfiniteRow
        title="RECOMMENDED GAMES"
        games={recommendedGames}
        cardWidth={140}
        cardHeight={170}
      />
    </>
  );
};

export default InfiniteGameRow;
