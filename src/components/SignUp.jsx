import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      {/* Card */}
      <div className="w-[380px] max-w-[95%] rounded-2xl border border-cyan-400/60 bg-gradient-to-b from-[#071427] to-[#020b18] p-6 shadow-2xl">

        {/* Back */}
        <button className="flex items-center gap-1 text-white text-sm mb-6">
          <ArrowLeft size={16} />
          Back
        </button>

        {/* Title */}
        <h1 className="text-white text-3xl font-semibold text-center">
          Sign Up
        </h1>
        <p className="text-gray-400 text-sm text-center mt-2 mb-6">
          Create your account by following these
          <br />
          simple steps.
        </p>

        {/* Username */}
        <div className="mb-4">
          <label className="text-white text-sm font-medium">
            Username <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter username"
            className="mt-2 w-full rounded-lg bg-gray-100 px-4 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-white text-sm font-medium">
            Password <span className="text-red-500">*</span>
          </label>
          <div className="relative mt-2">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              className="w-full rounded-lg bg-gray-100 px-4 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-cyan-400"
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

        {/* Campaign Code */}
        <div className="mb-4">
          <label className="text-white text-sm font-medium">
            Campaign Code
          </label>
          <input
            type="text"
            placeholder="Enter Campaign Code"
            className="mt-2 w-full rounded-lg bg-gray-100 px-4 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Phone / WhatsApp */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-white text-sm font-medium mb-2">
            Phone Number / WhatsApp
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
              alt="whatsapp"
              className="w-4 h-4"
            />
          </label>

          <div className="flex gap-3">
            <input
              type="text"
              value="+91"
              className="flex-1 rounded-lg bg-gray-100 px-4 py-3 text-sm text-black outline-none"
            />
            <button className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-black hover:bg-teal-500 transition">
              Send OTP
            </button>
          </div>
        </div>

        {/* Sign in link */}
        <p className="text-center text-sm text-gray-400 mb-5">
          Have an account?{" "}
          <span className="text-white font-semibold cursor-pointer">
            Sign in
          </span>
        </p>

        {/* Sign Up Button */}
        <button className="w-full rounded-full bg-teal-600 py-3 text-white font-semibold tracking-wide hover:bg-teal-500 transition">
          SIGN UP
        </button>
      </div>
    </div>
  );
};

export default SignUp;
