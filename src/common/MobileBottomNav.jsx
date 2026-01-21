import React from "react";
import {
  Home,
  Radio,
  Globe,
  Dice5,
  User
} from "lucide-react";

const MobileBottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-primary border-t border-gray-700 md:hidden">
      <div className="flex justify-around items-center h-16 text-gray-300 text-xs">

        <NavItem icon={<Globe size={20} />} label="Sportsbook" />
        <NavItem icon={<Radio size={20} />} label="In-play" />

        {/* Active */}
        <div className="flex flex-col items-center text-cyan-400">
          <div className="w-10 h-10 bg-[#0B1220] rounded-full flex items-center justify-center -mt-6 border-2 border-cyan-400">
            <Home size={22} />
          </div>
          <span className="mt-1">Home</span>
        </div>

        <NavItem icon={<Dice5 size={20} />} label="Casino" />
        <NavItem icon={<User size={20} />} label="Preferences" />

      </div>
    </div>
  );
};

const NavItem = ({ icon, label }) => (
  <div className="flex flex-col items-center">
    {icon}
    <span className="mt-1">{label}</span>
  </div>
);

export default MobileBottomNav;
