import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./common/Navbar";
import MobileBottomNav from "./common/MobileBottomNav";
import Home from "./pages/Home";
import "./App.css";
// import { Route } from "lucide-react";
import { Route, Routes, useLocation } from "react-router-dom";
import CricketBettingDashboard from "./components/CricketBettingDashboard";
import NoEvents from "./components/NoEvents";
import Inplay from "./pages/Inplay";
import Casino from "./pages/Casino";
import MultiMarketsSection from "./components/MultiMarketsSection";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import Promotions from "./components/Promotions";
import MyBets from "./components/MyBets";
import MyWallet from "./components/MyWallet";
import AffiliateProgram from "./components/AffiliateProgram";
import BettingProfitLoss from "./components/BettingProfitLoss";
import TurnoverHistory from "./components/TurnoverHistory";
import AccountStatement from "./components/AccountStatement";
import BonusStatement from "./components/BonusStatement";
import DepositTurnover from "./components/DepositTurnover";
import MyTransactions from "./components/MyTransactions";
import StakeSettings from "./components/StakeSettings";
import GameRules from "./components/GameRules";
import MyProfile from "./components/MyProfile";
import MyProfile2FA from "./components/MyProfile2FA";



function App() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const location = useLocation();

  const isAuthPage =
    location.pathname.startsWith("/signup") ||
    location.pathname.startsWith("/signin");

  return (
    <div className="flex bg-primary">

      {!isAuthPage && (
        <Sidebar open={openSidebar} setOpen={setOpenSidebar} />
      )}

      <div className="flex-1 flex flex-col overflow-hidden">

        {!isAuthPage && <Navbar setOpen={setOpenSidebar} />}

        <div
          className={`flex-1 overflow-y-auto overflow-x-hidden
            ${isAuthPage ? "p-0" : "p-3 pb-16 md:pb-0"}
          `}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cricket" element={<CricketBettingDashboard />} />
            <Route path="/inplay" element={<Inplay />} />
            <Route path="/casino" element={<Casino />} />
            <Route path="/multi-markets" element={<MultiMarketsSection />} />

            {/* AUTH */}
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/promotions" element={<Promotions />} />
            <Route path="/mybets" element={<MyBets />} />
            <Route path="/mywallet" element={<MyWallet />} />
            <Route path="/affiliate" element={<AffiliateProgram />} />
            <Route path="/betting-profit-loss" element={<BettingProfitLoss />} />
            <Route path="/turnover-history" element={<TurnoverHistory />} />
            <Route path="/account-statement" element={<AccountStatement />} />
            <Route path="/bonus-statement" element={<BonusStatement />} />
            <Route path="/deposit-turnover" element={<DepositTurnover />} />
            <Route path="/my-transactions" element={<MyTransactions />} />
            <Route path="/stake-settings" element={<StakeSettings />} />
            <Route path="/game-rules" element={<GameRules />} />
            <Route path="/my-profile" element={<MyProfile />} />
            <Route path="/2fa" element={<MyProfile2FA />} />

          </Routes>
        </div>
      </div>

      {!isAuthPage && <MobileBottomNav />}
    </div>
  );
}


export default App;
