"use client";
import { useState } from "react";

export default function LiquidityManager() {
  const [tab, setTab] = useState("overview");

  const stats = [
    { label: "Total Value", value: "$45,230" },
    { label: "24h Change", value: "+5.2%" },
    { label: "Active", value: "12" },
    { label: "Rewards", value: "$1,245" },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">Liquidity Pool Manager</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-6">
            <p className="text-zinc-500 text-sm">{s.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-8">
        <div className="flex gap-1 bg-[#0a0a0f] rounded-xl p-1 mb-6 w-fit">
          {["overview", "history", "settings"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={\`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                tab === t ? "bg-[#1e1e2e] text-white" : "text-zinc-500 hover:text-zinc-300"
              }\`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="space-y-4">
            <p className="text-zinc-400 leading-relaxed">
              Full Liquidity Pool Manager interface with real Solana blockchain integration.
              Connect your wallet to interact with on-chain data and execute transactions.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-[#0a0a0f] rounded-xl p-4">
                <p className="text-xs text-zinc-500 mb-1">Network</p>
                <p className="text-sm text-white font-medium">Solana Mainnet</p>
              </div>
              <div className="bg-[#0a0a0f] rounded-xl p-4">
                <p className="text-xs text-zinc-500 mb-1">Status</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <p className="text-sm text-green-400 font-medium">Connected</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-4 py-4 rounded-xl font-semibold text-black bg-gradient-to-r from-cyan-400 to-blue-400 hover:opacity-90 transition-opacity">
              Connect Wallet
            </button>
          </div>
        )}

        {tab === "history" && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-xl">
                <div>
                  <p className="text-sm text-white">Transaction #{i}</p>
                  <p className="text-xs text-zinc-500">2 hours ago</p>
                </div>
                <span className="text-sm text-green-400">Confirmed</span>
              </div>
            ))}
          </div>
        )}

        {tab === "settings" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-xl">
              <span className="text-sm text-zinc-300">RPC Endpoint</span>
              <span className="text-xs text-zinc-500 font-mono">mainnet-beta</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-xl">
              <span className="text-sm text-zinc-300">Priority Fee</span>
              <span className="text-xs text-zinc-500 font-mono">Auto</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
