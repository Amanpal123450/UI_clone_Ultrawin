import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black">
      {/* Card */}
      <div className="relative w-[380px] max-w-[95%] rounded-2xl border border-cyan-400/60 bg-gradient-to-b from-[#071427] to-[#020b18] p-6 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button className="flex items-center gap-1 text-white text-sm">
            <ArrowLeft size={16} />
            Back
          </button>

          <button className="bg-teal-500 text-black text-xs font-semibold px-4 py-1.5 rounded-full">
            Demo login
          </button>
        </div>

        {/* Title */}
        <h1 className="text-white text-3xl font-semibold mb-2">
          Sign in
        </h1>
        <p className="text-gray-400 text-sm mb-6">
          Please enter your login details here.
        </p>

        {/* Username */}
        <div className="mb-4">
          <label className="text-white text-sm font-medium">
            Username <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Username"
            className="mt-2 w-full rounded-lg bg-white px-4 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="text-white text-sm font-medium">
            Password <span className="text-red-500">*</span>
          </label>

          <div className="relative mt-2">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full rounded-lg bg-white px-4 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Forgot */}
        <div className="text-right mb-6">
          <button className="text-white text-sm hover:underline">
            Forgot Username/Password?
          </button>
        </div>

        {/* Login Button */}
        <button className="w-full rounded-full bg-teal-500 py-3 text-white font-semibold tracking-wide hover:bg-teal-400 transition">
          LOGIN
        </button>

        {/* Footer */}
        <div className="mt-6 border-t border-cyan-400/30 pt-4 text-center">
          <p className="text-gray-400 text-sm">
            Don’t have account?{" "}
            <span className="text-white font-semibold cursor-pointer">
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
