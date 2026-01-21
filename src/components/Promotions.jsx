import React from "react";

const Promotions = () => {
  return (
    <div className="w-full bg-[var(--color-navbar-bg)]">
      
      {/* 🔹 PROMOTIONS HEADER */}
      <div className="flex items-center gap-3 mb-6 rounded-full px-4 py-2 border border-cyan-400/40 bg-[#061428]">
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white">
          <span className="text-sm font-bold text-black">🏷️</span>
        </div>
        <h2 className="text-white font-semibold tracking-wide">
          PROMOTIONS
        </h2>
      </div>

      {/* 🔹 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 🟢 WELCOME BONUS */}
        <div className="relative h-68 rounded-2xl overflow-hidden bg-gradient-to-r from-[#061b2f] to-[#032d3a]">


          <div className="flex ">
            {/* Left Illustration */}
            <div className="w-full flex items-center justify-center">
              <img
                src="https://res.cloudinary.com/dknrega1a/image/upload/v1768910563/dd5b2847-bc9e-4069-befe-a70aed09c801_yah0jc.webp"
                alt="affiliate"
                className="w-full h-full"
              />
            </div>

          
           
          </div>

          {/* Button */}
          <div className="bg-teal-600 p-4 flex justify-end">
            <button className="bg-cyan-300 text-black px-6 py-2 rounded-full font-semibold hover:bg-cyan-200">
              Know More
            </button>
          </div>
        </div>

        {/* 🟣 AFFILIATE MARKETING */}
        <div className="relative h-68 rounded-2xl overflow-hidden bg-gradient-to-r from-[#061b2f] to-[#032d3a]">


          <div className="flex ">
            {/* Left Illustration */}
            <div className="w-full flex items-center justify-center">
              <img
                src="https://res.cloudinary.com/dknrega1a/image/upload/v1768910563/8f22f4bf-5fea-439b-a714-e4f576f2a3c1_kuyqfk.webp"
                alt="affiliate"
                className="w-full h-full"
              />
            </div>

          
           
          </div>

          {/* Button */}
          <div className="bg-teal-600 p-4 flex justify-end">
            <button className="bg-cyan-300 text-black px-6 py-2 rounded-full font-semibold hover:bg-cyan-200">
              Know More
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Promotions;
