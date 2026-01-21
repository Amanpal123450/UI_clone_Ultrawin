import React from "react";

const Homepageview = () => {
  return (
    <div className="px-4 py-2 text-white overflow-x-hidden">
      {/* Deposit / Withdraw */}
      <div className="flex gap-4 mb-2">
        <button className="flex-1 bg-green-600 border border-white rounded-lg font-medium">
          DEPOSIT
        </button>
        <button className="flex-1 bg-orange-500 border border-white rounded-lg font-medium">
          WITHDRAW
        </button>
      </div>

      {/* Banners */}
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
  
  {/* BONUS BANNER */}
  <div className="relative rounded-xl overflow-hidden h-48 w-full border border-gray-100">
    <img
      src="https://res.cloudinary.com/dknrega1a/image/upload/v1768808634/banner__2e2060be-dbbc-4f98-a397-41c5cde20fe0_1_klrxog.webp"
      alt="Bonus Banner"
      className="inset-0 w-full h-full object-cover"
    />
  </div>

  {/* AFFILIATE BANNER */}
  <div className="relative rounded-xl overflow-hidden h-48 w-full border border-gray-100">
    <img
      src="https://res.cloudinary.com/dknrega1a/image/upload/v1768808635/banner__0ac0f9cc-7ea3-4d1c-9edc-b97ef48d2207_mujxa5.webp"
      alt="Affiliate Banner"
      className="inset-0 w-full h-full object-cover"
    />
  </div>

</div>


      {/* Top Matches */}
      <h2 className="text-2xl font-bold mb-4">TOP MATCHES</h2>
      {/* UNDERLINE */}
      <div className="relative mb-4">
        <div className="h-1 w-16 bg-cyan-400 rounded-full" />
        <div className="absolute top-[1px] h-[2px] w-full bg-cyan-400" />
      </div>

{/* Horizontal Scroll Wrapper */}
<div className="relative -mx-4 px-4">
<div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">

  {[1, 2, 3, 4].map((_, i) => (
    <div
      key={i}
      className="min-w-[320px] bg-primary border border-gray-700 rounded-xl p-4 space-y-3 flex-shrink-0"
    >
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Sport Icon */}
          <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center">
            🏏
          </div>
          <span className="text-cyan-400 font-semibold text-sm">
            CRICKET
          </span>
        </div>

        {/* Market Pills */}
        <div className="flex gap-1">
          {["MO", "BM", "F"].map((m) => (
            <span
              key={m}
              className="bg-cyan-600 text-xs px-2 py-0.5 rounded-full"
            >
              {m}
            </span>
          ))}
        </div>
      </div>

      {/* LEAGUE */}
      <p className="text-cyan-300 text-sm font-medium">
        International T20 Matches
      </p>

      {/* TEAMS */}
      <p className="font-semibold">
        Team A <span className="text-red-500">VS</span> Team B
      </p>

      {/* TIME + LIVE */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-300">Today 08:00 PM</span>
        <span className="text-red-500 text-xs font-bold flex items-center gap-1">
          ● LIVE
        </span>
      </div>

      {/* ODDS */}
      <div className="flex gap-2">
        <button className="flex-1 bg-blue-500 py-2 rounded text-sm font-semibold">
          1.80
        </button>
        <button className="flex-1 bg-pink-500 py-2 rounded text-sm font-semibold">
          1.85
        </button>
      </div>
    </div>
  ))}
</div>
</div>
    
    {/* CRICKET BATTLE BANNER */}

     
{/* TITLE + UNDERLINE */}
<div className="mb-3">
  <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
    CRICKET BATTLE
  </h2>

  {/* underline bar */}
  <div className="mt-2 w-full relative">
  {/* Short thick line */}
  <div className="h-2 w-16 bg-cyan-400 rounded-full" />

  {/* Long thin line */}
  <div className="absolute left-0 top-[2.5px] h-[2px] w-full bg-cyan-400" />
</div>

</div>

{/* CRICKET BATTLE BANNER */}
<div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden mb-6">
  <img
    src="https://res.cloudinary.com/dknrega1a/image/upload/v1768810110/cricket_battle.9a44e4b8_cnscz8.webp"
    alt="Cricket Battle"
    className=" w-full h-full object-cover"
  />

  {/* optional dark overlay */}
  <div className="absolute inset-0 bg-black/30" />
</div>


    </div>
  );
};

export default Homepageview;
