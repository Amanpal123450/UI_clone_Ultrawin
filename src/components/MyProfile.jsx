import React from "react";
import { User, Lock } from "lucide-react";

const MyProfile = () => {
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
            <div className="flex items-center gap-3 bg-cyan-400 text-black rounded-xl px-4 py-3 font-semibold">
              <User size={18} />
              Personal Info
            </div>

            <div className="flex items-center gap-3 bg-[#0f1e33] rounded-xl px-4 py-3 font-semibold">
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

          {/* Form */}
          <div className="space-y-6">
            {[
              { label: "Full Name", value: "Sachin Kumar" },
              { label: "Username", value: "Demo User" },
              { label: "Phone Number", value: "6209493994" },
              { label: "Email Address", value: "Enter" },
              { label: "Address", value: "Enter" },
              { label: "City", value: "Enter" },
              { label: "Pincode", value: "Enter" },
            ].map((field, i) => (
              <div key={i}>
                <span className="inline-block bg-[#0f1e33] border border-cyan-400 text-sm px-4 py-1 rounded-full mb-2">
                  {field.label}
                </span>

                <div className="bg-[#3b4a63] rounded-full px-6 py-4 text-lg text-white/80">
                  {field.value}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default MyProfile;
