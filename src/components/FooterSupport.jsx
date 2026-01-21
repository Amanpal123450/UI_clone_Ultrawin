import React from "react";
import { PhoneCall } from "lucide-react";

const FooterSupport = () => {
  return (
    <footer className="bg-[#020617] text-white mt-16">
      {/* 🔹 TOP HELP BAR */}
      <div className="bg-teal-600 py-6 flex flex-col items-center justify-center text-center gap-3">
        <p className="text-lg font-medium">
          Need help? Our 24/7 support team is here for you anytime!
        </p>
        <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center">
          <PhoneCall className="text-teal-400" size={20} />
        </div>
      </div>

      {/* 🔹 SECURITY SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row gap-8 items-start">
        {/* LEFT */}
        <div className="flex gap-4 items-start max-w-2xl">
          <img
            src="https://res.cloudinary.com/dknrega1a/image/upload/v1768824131/secure.e824a057_y1wvi2.png"
            alt="Secure SSL"
            className="w-32 h-20 object-contain bg-white rounded p-2"
          />
          <div>
            <h3 className="text-xl font-bold mb-1">100% Safe</h3>
            <p className="text-gray-300 text-sm">
              Your data is safe with encrypted protection. Enjoy a secure and
              private connection.
            </p>
          </div>
        </div>

      </div>

      {/* 🔹 DIVIDER */}
      <div className="h-px bg-cyan-400/40 mx-6" />

      <div className="flex justify-end flex-2 gap-4  mr-23 lg:ml-auto">
          <div className="w-20 h-20 bg-[#0B1220] rounded-xl flex items-center justify-center">
           <img src="https://res.cloudinary.com/dknrega1a/image/upload/v1768824131/download_21_hpyyuc.png" alt="Gamcare" className="w-16 h-16 object-contain" />
          </div>
          <div className="w-20 h-20 bg-[#0B1220] rounded-xl flex items-center justify-center">
            <span className="text-xl font-bold">18+</span>
          </div>
        </div>

      {/* 🔹 BOTTOM TEXT */}
      <div className="max-w-7xl mx-auto px-6 py-6 text-gray-400 text-sm">
        <p className="mb-4">
          Ultrawin provides a smooth and secure betting experience with a
          variety of reliable payment options. Whether you’re placing bets on
          casino games or sports, our platform ensures quick and hassle-free
          transactions. Enjoy seamless deposits and withdrawals, and focus on
          the thrill of the game.
        </p>

        <p className="text-white">
          © Copyright 2024. All Rights Reserved. Powered by Ultrawin.
        </p>
      </div>
    </footer>
  );
};

export default FooterSupport;
