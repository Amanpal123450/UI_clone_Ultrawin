import React from "react";

const NoEvents = ({
  title = "No Matches Available",
  subtitle = "There are currently no upcoming matches for this sport."
}) => {
  return (
    <div className="w-full flex justify-center items-start p-4">
      <div
        className="
          w-[95%] sm:w-[90%] md:w-[80%]
          bg-gradient-to-r from-[#0f1f38] to-[#0a1628]
          rounded-2xl
          px-6 py-8
          flex flex-col items-center
          text-center
          shadow-lg
        "
      >
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/747/747310.png"
            alt="no events"
            className="w-8 h-8 object-contain"
          />
        </div>

        {/* Text */}
        <h2 className="text-white text-xl sm:text-2xl font-semibold mb-2">
          {title}
        </h2>

        <p className="text-zinc-400 text-sm sm:text-base max-w-md">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default NoEvents;
