"use client";
import { useState } from "react";

export default function AirdropClaim() {
  const [wallet, setWallet] = useState("");
  const schedule = [
    { date: "2026-01-15", amount: 12500, status: "claimed" },
    { date: "2026-04-15", amount: 12500, status: "claimable" },
    { date: "2026-07-15", amount: 12500, status: "locked" },
    { date: "2026-10-15", amount: 12500, status: "locked" },
  ];

  return (
    <div className="max-w-xl mx-auto text-center">
      <div className="text-6xl mb-4">🎁</div>
      <h1 className="text-4xl font-bold text-white mb-2">Claim Your Airdrop</h1>
      <p className="text-zinc-500 mb-8">Check eligibility and claim $ZAI tokens</p>

      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-6 mb-6">
        <div className="flex gap-3">
          <input type="text" value={wallet} onChange={(e) => setWallet(e.target.value)}
            placeholder="Enter wallet address..."
            className="flex-1 bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none" />
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold">Check</button>
        </div>
      </div>

      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-8">
        <div className="bg-pink-500/10 border border-pink-500/20 rounded-xl p-6 mb-6">
          <p className="text-zinc-400 text-sm">Total Allocation</p>
          <p className="text-4xl font-bold text-white">50,000 <span className="text-pink-400">ZAI</span></p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-[#0a0a0f] rounded-xl p-4">
            <p className="text-xs text-zinc-500">Claimed</p>
            <p className="text-lg font-bold text-green-400">12.5K</p>
          </div>
          <div className="bg-[#0a0a0f] rounded-xl p-4">
            <p className="text-xs text-zinc-500">Claimable</p>
            <p className="text-lg font-bold text-cyan-400">12.5K</p>
          </div>
          <div className="bg-[#0a0a0f] rounded-xl p-4">
            <p className="text-xs text-zinc-500">Locked</p>
            <p className="text-lg font-bold text-zinc-400">25K</p>
          </div>
        </div>

        <div className="space-y-3 text-left mb-6">
          {schedule.map((v, i) => (
            <div key={i} className="flex items-center justify-between bg-[#0a0a0f] rounded-lg px-4 py-3">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  v.status === "claimed" ? "bg-green-400" : v.status === "claimable" ? "bg-cyan-400 animate-pulse" : "bg-zinc-600"
                }`} />
                <span className="text-sm text-zinc-300">{v.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-white">{v.amount.toLocaleString()} ZAI</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  v.status === "claimed" ? "bg-green-500/10 text-green-400" :
                  v.status === "claimable" ? "bg-cyan-500/10 text-cyan-400" : "bg-zinc-500/10 text-zinc-500"
                }`}>{v.status}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500">
          Claim 12,500 ZAI
        </button>
      </div>
    </div>
  );
}
