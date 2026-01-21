import React, { useState } from "react";
import { Menu, Info, ChevronDown } from "lucide-react";
import { Link, Links, NavLink } from "react-router-dom";

const Navbar = ({ setOpen }) => {
  return (
    <div className="header-dark w-full h-14 bg-[var(--color-navbar-bg)] text-white flex items-center justify-between px-4 md:px-6">

      
      {/* LEFT */}
      <div className="flex items-center gap-3 md:gap-6">
  <button onClick={() => setOpen(true)} className="md:hidden">
    <Menu size={22} />
  </button>

  <div className="hidden md:flex items-center gap-6">

    <NavLink
      to="/"
      className={({ isActive }) =>
        `px-3 py-1 rounded-full font-semibold transition
        ${
          isActive
            ? "bg-cyan-500 text-black"
            : "text-white hover:bg-cyan-500/20"
        }`
      }
    >
      Home
    </NavLink>

    <NavLink
      to="/inplay"
      className={({ isActive }) =>
        `px-3 py-1 rounded-full font-semibold transition
        ${
          isActive
            ? "bg-cyan-500 text-black"
            : "text-white hover:bg-cyan-500/20"
        }`
      }
    >
      Inplay
    </NavLink>

    <span className="text-white/70">Sportsbook</span>

    <NavLink
      to="/casino"
      className={({ isActive }) =>
        `px-3 py-1 rounded-full font-semibold transition
        ${
          isActive
            ? "bg-cyan-500 text-black"
            : "text-white hover:bg-cyan-500/20"
        }`
      }
    >
      Casino
    </NavLink>


    <NavLink
      to="/multi-markets"
      className={({ isActive }) =>
        `px-3 py-1 rounded-full font-semibold transition
        ${
          isActive
            ? "bg-cyan-500 text-black"
            : "text-white hover:bg-cyan-500/20"
        }`
      }
    >
      Multi Markets
    </NavLink>  
    
  </div>
</div>


      {/* RIGHT (IMAGE JAISE) */}
      <div className="flex items-center gap-4 text-sm">

        {/* Balance + Exp */}
        <div className="sm:flex flex-col leading-tight">
          <div className="flex items-center gap-1">
            <span>Balance: 0.00</span>
            <Info size={14} />
          </div>
          <span className="text-gray-300">Exp: 0.00</span>
        </div>

        {/* User */}
        <UserSwitcher />

      </div>
    </div>
  );
};

const UserSwitcher = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">

      {/* 🔹 USER BAR */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 cursor-pointer select-none"
      >

         <span className="font-medium underline underline-offset-2">
          Demo User
        </span> 

        {/* LOGO */}
        <img
          src="https://res.cloudinary.com/dknrega1a/image/upload/v1768894106/dt_mac88_mjzwbf.webp"
          alt="user"
          className="w-6 h-6 rounded-full object-cover"
        />

        {/* NAME */}
       

        <ChevronDown
          size={16}
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </div>

      {/* 🔹 DROPDOWN */}
     {open && (
  <div
    className="absolute right-0 mt-2 w-40 bg-[#0b1528] border border-white/20 rounded-xl shadow-lg z-50"
    onClick={(e) => e.stopPropagation()} // ✅ FIX 1
  >
    {[
      { name: "99exch", path: "/99exch" },
      { name: "Lotus", path: "/lotus" },
      { name: "Ultrawin", path: "/ultrawin" },
      { name: "Login", path: "/signin" },
      { name: "Signup", path: "/signup" },
    ].map((item) => (
      <Link
        key={item.name}
        to={item.path}
        onClick={() => setOpen(false)} // ✅ FIX 3
        className="block px-4 py-2 text-sm hover:bg-cyan-500/10 cursor-pointer"
      >
        {item.name}
      </Link>
    ))}
  </div>
)}

    </div>
  );
};




export default Navbar;
