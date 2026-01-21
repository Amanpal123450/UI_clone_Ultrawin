import React from "react";
import { User, Lock } from "lucide-react";

const MyProfile2FA = () => {
  return (
    <div className="min-h-screen bg-primary text-white p-6">
      <div className="flex gap-6">

        {/* 🔹 LEFT SIDEBAR */}
        <div className="w-[280px] bg-[#22324a] rounded-2xl p-5 flex flex-col gap-5">

          {/* User */}
          <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className="w-14 h-14 rounded-full bg-white" />
            <span className="text-lg font-semibold">DEMO USER</span>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            {["Exposure Credited", "Available Balance", "Bonus Rewarded"].map(
              (item, i) => (
                <div
                  key={i}
                  className="border border-white/30 rounded-xl py-6 text-center font-medium"
                >
                  {item}
                </div>
              )
            )}
          </div>

          {/* Menu */}
          <div className="space-y-3 pt-3">
            <div className="flex items-center gap-3 bg-[#0f1e33] rounded-xl px-4 py-3 font-semibold">
              <User size={18} />
              Personal Info
            </div>

            <div className="flex items-center gap-3 bg-cyan-400 text-black rounded-xl px-4 py-3 font-semibold">
              <Lock size={18} />
              Change Password
            </div>
          </div>
        </div>

        {/* 🔹 RIGHT CONTENT */}
        <div className="flex-1">

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
              <User size={18} className="text-black" />
            </div>
            <h2 className="text-xl font-semibold">MY PROFILE</h2>
          </div>

          {/* 🔹 2FA CARD */}
          <div className="max-w-[650px] mx-auto bg-[#e9ecef] rounded-2xl p-10 text-black">

            <h3 className="text-2xl font-semibold mb-2">
              Two-Factor Authentication Setup
            </h3>

            <p className="text-gray-600 mb-8">
              Secure your account with an additional layer of protection
            </p>

            {/* Lock Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl text-4xl">
                🔐
              </div>
            </div>

            <h4 className="text-lg font-semibold mb-2">
              Enable Two-Factor Authentication
            </h4>

            <p className="text-gray-700 mb-6">
              Add an extra layer of security to your account with 2FA.
            </p>

            {/* Steps */}
            <div className="space-y-4 mb-8">
              {[
                "Download an authenticator app like Google Authenticator or Authy",
                "Scan the QR code that will be generated",
                "Enter the 6-digit code to complete setup",
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
                    {i + 1}
                  </div>
                  <span className="text-gray-800">{step}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <button className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-semibold py-4 rounded-lg text-lg tracking-wide">
              SETUP 2FA
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default MyProfile2FA;
