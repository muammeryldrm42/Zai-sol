"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { allTemplates } from "@/lib/templates";
import CodeViewer from "@/components/CodeViewer";

export default function TemplatePage() {
  const params = useParams();
  const slug = params.slug as string;
  const template = allTemplates.find((t) => t.slug === slug);
  const [shareCopied, setShareCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"split" | "code" | "preview">("split");

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <p className="text-4xl">404</p>
        <p className="text-zinc-500">Template not found</p>
        <Link href="/" className="text-cyan-400 text-sm">← Back</Link>
      </div>
    );
  }

  const handleShare = async () => {
    try { await navigator.clipboard.writeText(window.location.href); } catch {}
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const related = allTemplates.filter((t) => t.category === template.category && t.slug !== template.slug).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 glass border-b border-[#1e1e2e]/80">
        <div className="px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-black text-xs">Z</div>
            </Link>
            <div className="h-6 w-px bg-[#1e1e2e]" />
            <div className="flex items-center gap-3">
              <span className="text-2xl">{template.icon}</span>
              <div>
                <h1 className="text-sm font-semibold text-white">{template.name}</h1>
                <p className="text-xs text-zinc-500">{template.category}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 bg-[#0a0a0f] rounded-lg p-1 mr-2">
              {(["code", "split", "preview"] as const).map((m) => (
                <button key={m} onClick={() => setViewMode(m)}
                  className={`p-1.5 rounded-md text-xs transition-colors ${viewMode === m ? "bg-[#1e1e2e] text-white" : "text-zinc-600 hover:text-zinc-400"}`}
                  title={m}>
                  {m === "code" ? "</>" : m === "split" ? "⬚⬚" : "👁"}
                </button>
              ))}
            </div>
            <button onClick={handleShare}
              className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg transition-all ${
                shareCopied ? "bg-green-500/10 text-green-400 border border-green-500/20"
                           : "text-zinc-400 hover:text-white bg-[#1e1e2e] border border-[#2e2e4e]"
              }`}>
              {shareCopied ? "✓ Copied!" : "Share"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Code Panel */}
        {(viewMode === "split" || viewMode === "code") && (
          <div className={`${viewMode === "split" ? "w-1/2" : "w-full"} flex flex-col border-r border-[#1e1e2e]`}>
            <div className="flex-1 overflow-hidden p-3">
              <CodeViewer files={template.files} slug={template.slug} />
            </div>
          </div>
        )}

        {/* Preview Panel */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className={`${viewMode === "split" ? "w-1/2" : "w-full"} flex flex-col bg-[#0a0a0f]`}>
            <div className="px-4 py-2.5 border-b border-[#1e1e2e] flex items-center gap-2 bg-[#0a0a10]">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-zinc-500 font-mono">Preview</span>
            </div>
            <div className="flex-1 overflow-auto p-6">
              <Preview template={template} />
            </div>
          </div>
        )}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="border-t border-[#1e1e2e] px-4 py-3 bg-[#0a0a10]">
          <div className="flex items-center gap-4">
            <span className="text-xs text-zinc-600 shrink-0">Related:</span>
            <div className="flex gap-2 overflow-x-auto">
              {related.map((r) => (
                <Link key={r.slug} href={`/template/${r.slug}`}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12121a] border border-[#1e1e2e] hover:border-cyan-500/20 text-xs text-zinc-400 hover:text-white whitespace-nowrap">
                  <span>{r.icon}</span>{r.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Preview({ template }: { template: any }) {
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-6">
        <div className="text-center mb-6">
          <span className="text-5xl block mb-4">{template.icon}</span>
          <h2 className="text-xl font-bold text-white">{template.name}</h2>
          <p className="text-sm text-zinc-500 mt-2">{template.description}</p>
        </div>

        {/* Mock UI */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {[
              { l: "TVL", v: "$45.2M" },
              { l: "24h Volume", v: "$12.4M" },
            ].map((s) => (
              <div key={s.l} className="bg-[#0a0a0f] rounded-xl p-4">
                <p className="text-xs text-zinc-500">{s.l}</p>
                <p className="text-lg font-bold text-white mt-1">{s.v}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0a0a0f] rounded-xl p-4">
            <div className="flex justify-between text-xs text-zinc-500 mb-2">
              <span>Input</span>
              <span>Balance: 245.50</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-medium text-white">0.00</span>
              <span className="px-3 py-1.5 bg-[#1e1e2e] rounded-full text-sm font-medium text-white">SOL</span>
            </div>
          </div>

          <button className="w-full py-4 rounded-xl font-semibold text-black bg-gradient-to-r from-cyan-400 to-blue-400">
            Connect Wallet
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-[#1e1e2e]">
          <div className="flex items-center gap-2 text-xs text-zinc-600">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            Solana Mainnet · {template.files.length} files · Copy &amp; paste ready
          </div>
        </div>
      </div>
    </div>
  );
}
