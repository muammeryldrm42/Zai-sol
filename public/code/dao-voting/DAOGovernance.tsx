"use client";
import { useState } from "react";

interface Proposal {
  id: string;
  title: string;
  status: "active" | "passed" | "rejected";
  votesFor: number;
  votesAgainst: number;
  quorum: number;
}

const PROPOSALS: Proposal[] = [
  { id: "1", title: "Increase Staking Rewards to 8% APY", status: "active", votesFor: 2_450_000, votesAgainst: 890_000, quorum: 5_000_000 },
  { id: "2", title: "Treasury Diversification - 10% to USDC", status: "active", votesFor: 3_200_000, votesAgainst: 1_100_000, quorum: 5_000_000 },
  { id: "3", title: "Protocol V2 Upgrade Approval", status: "passed", votesFor: 8_900_000, votesAgainst: 450_000, quorum: 5_000_000 },
];

export default function DAOGovernance() {
  const [filter, setFilter] = useState<"all" | "active" | "passed">("all");
  const filtered = PROPOSALS.filter((p) => filter === "all" || p.status === filter);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[{ l: "Voting Power", v: "170K" }, { l: "Active", v: "2" }, { l: "Treasury", v: "$12.4M" }, { l: "Members", v: "8,921" }].map((s) => (
          <div key={s.l} className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-6">
            <p className="text-zinc-500 text-sm">{s.l}</p>
            <p className="text-2xl font-bold text-white mt-1">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl">
        <div className="p-6 border-b border-[#1e1e2e] flex justify-between">
          <div className="flex gap-2">
            {(["all", "active", "passed"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm ${filter === f ? "bg-violet-500/20 text-violet-400" : "text-zinc-500"}`}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 text-white text-sm font-semibold">
            + New Proposal
          </button>
        </div>

        <div className="divide-y divide-[#1e1e2e]/50">
          {filtered.map((p) => {
            const total = p.votesFor + p.votesAgainst;
            const pct = total > 0 ? (p.votesFor / total) * 100 : 0;
            return (
              <div key={p.id} className="p-6 hover:bg-[#1e1e2e]/20 cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    p.status === "active" ? "bg-cyan-500/10 text-cyan-400" : "bg-green-500/10 text-green-400"
                  }`}>{p.status}</span>
                  <h3 className="text-white font-medium">{p.title}</h3>
                </div>
                <div className="h-2 bg-[#0a0a0f] rounded-full overflow-hidden">
                  <div className="h-full bg-green-400 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <div className="flex justify-between text-xs text-zinc-500 mt-1">
                  <span>{pct.toFixed(0)}% For</span>
                  <span>Quorum: {((total / p.quorum) * 100).toFixed(0)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
