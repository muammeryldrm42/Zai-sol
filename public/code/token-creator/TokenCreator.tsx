"use client";
import { useState } from "react";

export default function TokenCreator() {
  const [config, setConfig] = useState({
    name: "", symbol: "", decimals: 9, supply: "1000000000",
    revokeMint: true, revokeFreeze: true,
  });
  const [step, setStep] = useState<"config" | "preview">("config");

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h1 className="text-3xl font-bold text-white mb-2">Create SPL Token</h1>
      <p className="text-zinc-500 mb-8">Deploy your token on Solana in seconds</p>

      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-8">
        {step === "config" ? (
          <div className="space-y-4 text-left">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Token Name</label>
                <input type="text" value={config.name}
                  onChange={(e) => setConfig({ ...config, name: e.target.value })}
                  placeholder="My Token"
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Symbol</label>
                <input type="text" value={config.symbol}
                  onChange={(e) => setConfig({ ...config, symbol: e.target.value.toUpperCase() })}
                  placeholder="TKN" maxLength={10}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none" />
              </div>
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">Total Supply</label>
              <input type="text" value={config.supply}
                onChange={(e) => setConfig({ ...config, supply: e.target.value })}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none" />
            </div>
            <div className="bg-[#0a0a0f] rounded-xl p-4 flex justify-between text-sm">
              <span className="text-zinc-400">Estimated Cost</span>
              <span className="text-white font-semibold">~0.015 SOL</span>
            </div>
            <button onClick={() => setStep("preview")} disabled={!config.name || !config.symbol}
              className="w-full py-4 rounded-xl font-semibold text-black bg-gradient-to-r from-amber-400 to-yellow-400 disabled:opacity-40">
              Preview Token
            </button>
          </div>
        ) : (
          <div>
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-yellow-500 mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-black">
              {config.symbol[0] || "T"}
            </div>
            <h2 className="text-2xl font-bold text-white">{config.name}</h2>
            <p className="text-zinc-500">${config.symbol}</p>
            <div className="grid grid-cols-2 gap-4 mt-4 text-left text-sm">
              <div className="bg-[#0a0a0f] rounded-lg p-3">
                <span className="text-zinc-500 block">Supply</span>
                <span className="text-white">{Number(config.supply).toLocaleString()}</span>
              </div>
              <div className="bg-[#0a0a0f] rounded-lg p-3">
                <span className="text-zinc-500 block">Decimals</span>
                <span className="text-white">{config.decimals}</span>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep("config")} className="flex-1 py-3 rounded-xl border border-[#2e2e4e] text-zinc-300">Back</button>
              <button className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 text-black font-semibold">Deploy Token</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
