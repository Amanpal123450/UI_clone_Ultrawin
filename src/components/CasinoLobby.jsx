import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* 🔹 DATA */
const casinoGames = [
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822512/ab_qbi7jf.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822511/MAC88-Y1MTP101_xgaylv.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822512/baccarat_podrv0.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822476/bc_js9twq.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822475/betsoft.3c4e30d7_pkhzkr.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822474/betgamestv.93bc45e4_eiwtk2.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822456/live88.f9657086_s330p5.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822453/mac88.52a46f6f_g7tyen.webp" },
   { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822475/betsoft.3c4e30d7_pkhzkr.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822474/betgamestv.93bc45e4_eiwtk2.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822456/live88.f9657086_s330p5.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822453/mac88.52a46f6f_g7tyen.webp" },
   { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822475/betsoft.3c4e30d7_pkhzkr.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822474/betgamestv.93bc45e4_eiwtk2.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822456/live88.f9657086_s330p5.webp" },
  { img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768822453/mac88.52a46f6f_g7tyen.webp" },
];

const CasinoLobby = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const section = el.scrollWidth / 3;
    el.scrollLeft = section;

    const onScroll = () => {
      if (el.scrollLeft >= section * 2) {
        el.scrollLeft -= section;
      } else if (el.scrollLeft <= section) {
        el.scrollLeft += section;
      }
    };

    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative mb-12">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold text-white">
          CASINO LOBBY
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center"
          >
            <ChevronLeft className="text-white" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center"
          >
            <ChevronRight className="text-white" />
          </button>
        </div>
      </div>

      {/* UNDERLINE */}
      <div className="relative mb-6">
        <div className="h-1 w-16 bg-cyan-400 rounded-full" />
        <div className="absolute top-[2px] h-[2px] w-full bg-cyan-400/70" />
      </div>

      {/* 🔁 INFINITE GRID */}
      <div
        ref={scrollRef}
        className="overflow-x-auto scrollbar-hide"
        onWheel={(e) => e.preventDefault()}       // ❌ mouse scroll
        onTouchMove={(e) => e.preventDefault()}  // ❌ mobile swipe
      >
        <div className="grid grid-rows-2 grid-flow-col auto-cols-max gap-4">
          {[...casinoGames, ...casinoGames, ...casinoGames].map((g, i) => (
            <div
              key={i}
              className="w-[120px] h-[100px] rounded-xl overflow-hidden bg-[#0B1220]"
            >
              <img
                src={g.img}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CasinoLobby;
