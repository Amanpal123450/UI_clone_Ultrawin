import React from "react";

const games = [
  {
    title: "Aviator",
    img: "https://tenor.com/en-IN/view/aviator-gif-12142775584428350150.gif",
  },
  {
    title: "Live Prediction",
    img: "https://tenor.com/en-IN/view/undercity-nights-riot-games-league-of-legends-arcane-riot-gauntlet-gif-23854547.gif",
    badge: "24/7",
  },
  {
    title: "Chicken Games",
    img: "https://tenor.com/en-IN/view/anime-smile-nice-win-winner-gif-6123882993456047615.gif",
  },
  {
    title: "Color Prediction",
    img: "https://tenor.com/en-IN/view/kiki-poker-add-gif-15259934.gif",
  },
  {
    title: "Bombay Live",
    img: "https://tenor.com/en-IN/view/qualifier-playoffs-swag-winner-eliminator-gif-9996328034613432534.gif",
  },
  {
    title: "Mines",
    img: "https://tenor.com/en-IN/view/qualifier-playoffs-swag-winner-eliminator-gif-18997062.gif",
  },
];

const TrendingGames = () => {
  return (
    <div className="my-5">
      {/* TITLE */}
      <h2 className="text-3xl font-extrabold text-white tracking-wide">
        TRENDING GAMES
      </h2>

      {/* UNDERLINE */}
      <div className="relative mt-2 mb-6">
        <div className="h-1 w-16 bg-cyan-400 rounded-full" />
        <div className="absolute top-[2px] h-[2px] w-full bg-cyan-400/70" />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-2 md:gap-6">
        {games.map((game, i) => (
          <div
            key={i}
            className="relative rounded overflow-hidden bg-[#0B1220] group"
          >
            {/* IMAGE / GIF */}
            <img
              src={game.img}
              alt={game.title}
              className="w-full md:h-56 h-28 sm:h-42 object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* OPTIONAL BADGE */}
            {game.badge && (
              <div className="absolute top-3 right-3 w-10 h-10 rounded-full border-2 border-yellow-400 flex items-center justify-center text-xs font-bold text-yellow-400 bg-black/50">
                {game.badge}
              </div>
            )}

            {/* TITLE OVERLAY */}
            <div className="absolute inset-0 bg-black/20 flex items-end">
              <h3 className="p-4 text-xl font-bold text-yellow-400 drop-shadow">
                {game.title.toUpperCase()}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingGames;
