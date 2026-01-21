import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const items = [
  { title: "Race Track", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/__3-SNAKES_euvkc8.webp" },
  { title: "Jhandi Munda", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/PUMP_f7y28w.webp" },
  { title: "Twist X", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/__1-THE-VOICE_bxwmva.webp" },
  { title: "The Voice", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/__2-PACKS_jafruf.webp" },
  { title: "Deal or No Deal", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/__RACE-TRACK_1_iippbo.webp" },
  { title: "Snakes", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/__JHANDI-MUNDA_ojrcjy.webp" },
  { title: "Pump", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811884/__1-AUTO-ROULETTE_1_rflzkf.webp" },
   { title: "Race Track", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/__3-SNAKES_euvkc8.webp" },
  { title: "Jhandi Munda", img: "https://res.cloudinary.com/dknrega1a/image/upload/v1768811883/PUMP_f7y28w.webp" },
];

const NewLaunchCarousel = () => {
  const scrollRef = useRef(null);

  /* AUTO SCROLL */
  useEffect(() => {
    const interval = setInterval(() => {
      if (!scrollRef.current) return;

      scrollRef.current.scrollBy({
        left: 260,
        behavior: "smooth",
      });

      // loop back
      if (
        scrollRef.current.scrollLeft +
          scrollRef.current.clientWidth >=
        scrollRef.current.scrollWidth - 10
      ) {
        scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "left" ? -260 : 260,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative mt-8">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">NEW LAUNCH</h2>

        <div className="hidden md:flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center"
          >
            <ChevronLeft className="text-white" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center"
          >
            <ChevronRight  className="text-white"/>
          </button>
        </div>
      </div>

      {/* UNDERLINE */}
      <div className="relative mb-4">
        <div className="h-1 w-16 bg-cyan-400 rounded-full" />
        <div className="absolute top-[1px] h-[2px] w-full bg-cyan-400" />
      </div>

      {/* CAROUSEL */}
      <div
        ref={scrollRef}
        className="flex gap-4 p-4 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="min-w-[180px] md:min-w-[150px] h-48 rounded-xl overflow-hidden flex-shrink-0 bg-black"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewLaunchCarousel;
