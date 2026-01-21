import React, { useState } from "react";
import { ChevronDown, FileText } from "lucide-react";

const rules = [
  {
    title: "Deposit Bonus",
    content: `
DEPOSIT BONUS = 5% IMPS Deposit (APPLIED FOR EVERY IMPS DEPOSIT)

PAYMENT METHOD = BANK TRANSFER (IMPS)
MAX. BONUS = 500
TURNOVER = 3X ROLLING ON DEPOSIT AMOUNT
CATEGORIES APPLIED = SPORTS [CRICKET]
EXPIRY DAYS = 7

NOTE:
ROLLING WILL BE APPLICABLE ONLY ON EXCHANGE'S CRICKET MATCHES.
(NOT APPLICABLE ON SPORTSBOOK AND PREMIUM MARKETS)

All the deposits require 50% wagering.
Example: If you deposit 100 then required wagering = 50.

Minimum deposit amount: ₹500
Any withdrawal below ₹100 is not allowed.

If balance > ₹500 → Minimum withdrawal ₹500
If balance ≤ ₹500 → Minimum withdrawal = available balance
You can withdraw only 4 times in a day.

Company reserves the right to suspend/void any ID or bets if found illegitimate
(vpn / robot-use / multiple entries / punching).
Only winning bets will be voided.
`
  },
  {
    title: "Deposit Wagering",
    content: `
Please refer to Deposit Turnover report for progress of wagering on each deposit.
`
  },
  {
    title: "Deposit Limits",
    content: `
Minimum Deposit: ₹500
Maximum Bonus: ₹500
`
  },
  {
    title: "Withdraw Limits",
    content: `
Minimum Withdrawal Rules apply as per available balance.
Maximum 4 withdrawals allowed per day.
`
  },
  {
    title: "Football Fancy",
    content: `
Tournament goals are counted in 90 minutes + extra time.
Penalty shootouts are NOT counted.
`
  },
  {
    title: "Big Bash League",
    content: `
Special fancy rules apply for BBL tournaments.
Match abandonment rules apply as defined by management.
`
  },
  {
    title: "Wbbl Tournament Rules",
    content: `
WBBL tournament rules apply as per official cricket boards.
`
  },
  {
    title: "Lunch Favourite",
    content: `
Lunch favourite will be considered based on match odds at lunch.
Management decision will be final.
`
  },
  {
    title: "Bookmaker",
    content: `
Bookmaker market rules apply as per exchange policies.
`
  },
  {
    title: "Speed Cash Rules",
    content: `
Speed Cash eligibility:
• Plus on both selections
• Difference ≤ 10
• 3% deducted from smaller win
`
  }
];

const GameRules = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen bg-[var(--color-navbar-bg)] text-white p-4">

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
          <FileText size={18} className="text-black" />
        </div>
        <h2 className="text-xl font-semibold">GAME RULES</h2>
      </div>

      {/* 🔹 ACCORDION */}
      <div className="space-y-4">
        {rules.map((rule, index) => (
          <div
            key={index}
            className="bg-[#22324a] rounded-2xl overflow-hidden"
          >
            {/* Header */}
            <button
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              className="w-full flex items-center justify-between px-6 py-4 text-left"
            >
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 flex items-center justify-center bg-cyan-400 text-black rounded-full">
                  <ChevronDown
                    size={18}
                    className={`transition ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </span>
                <span className="text-lg font-medium">
                  {rule.title}
                </span>
              </div>
            </button>

            {/* Content */}
            {openIndex === index && (
              <div className="px-6 pb-6 text-sm text-gray-200 whitespace-pre-line leading-relaxed">
                {rule.content}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

export default GameRules;
