"use client";
import { useState } from "react";

interface LaunchConfig {
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: number;
  description: string;
  initialPrice: number;
  liquidityPercent: number;
  revokeMint: boolean;
  revokeFreeze: boolean;
}

export default function LaunchpadPage() {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<LaunchConfig>({
    name: "", symbol: "", decimals: 9, totalSupply: 1_000_000_000,
    description: "", initialPrice: 0.0001, liquidityPercent: 80,
    revokeMint: true, revokeFreeze: true,
  });

  const steps = ["Token Details", "Social Links", "Launch Config", "Review & Launch"];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
              step >= i + 1 ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-black" : "bg-[#1e1e2e] text-zinc-500"
            }`}>{i + 1}</div>
            {i < steps.length - 1 && <div className={`w-16 h-0.5 mx-2 ${step > i + 1 ? "bg-orange-500" : "bg-[#1e1e2e]"}`} />}
          </div>
        ))}
      </div>

      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-6">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Token Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Token Name</label>
                <input type="text" value={config.name} onChange={(e) => setConfig({ ...config, name: e.target.value })}
                  placeholder="My Token" className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500/50" />
              </div>
              <div>
                <label className="text-sm text-zinc-400 mb-1 block">Symbol</label>
                <input type="text" value={config.symbol} onChange={(e) => setConfig({ ...config, symbol: e.target.value.toUpperCase() })}
                  placeholder="TKN" maxLength={10} className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500/50" />
              </div>
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">Total Supply</label>
              <input type="text" value={config.totalSupply.toLocaleString()} onChange={(e) => setConfig({ ...config, totalSupply: Number(e.target.value.replace(/,/g, "")) || 0 })}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none focus:border-orange-500/50" />
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">Description</label>
              <textarea value={config.description} onChange={(e) => setConfig({ ...config, description: e.target.value })}
                placeholder="Describe your token..." rows={3}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white outline-none resize-none focus:border-orange-500/50" />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-black">
              {config.symbol?.[0] || "T"}
            </div>
            <h2 className="text-2xl font-bold text-white">{config.name || "My Token"}</h2>
            <p className="text-zinc-500">${config.symbol || "TKN"}</p>
            <div className="bg-[#0a0a0f] rounded-xl p-4 mt-4 text-left text-sm space-y-2">
              <div className="flex justify-between"><span className="text-zinc-500">Supply</span><span className="text-white">{config.totalSupply.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-zinc-500">Decimals</span><span className="text-white">{config.decimals}</span></div>
              <div className="flex justify-between"><span className="text-zinc-500">Mint Authority</span><span className="text-green-400">{config.revokeMint ? "Revoked" : "Active"}</span></div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-6">
          {step > 1 && <button onClick={() => setStep(step - 1)} className="px-6 py-3 rounded-xl border border-[#2e2e4e] text-zinc-300 hover:bg-[#1e1e2e]">Back</button>}
          <button onClick={() => setStep(Math.min(step + 1, 4))} className="ml-auto px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-semibold hover:opacity-90">
            {step === 4 ? "Deploy Token" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
