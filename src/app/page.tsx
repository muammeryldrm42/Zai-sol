"use client";
import { useState, useMemo } from "react";
import Header from "@/components/Header";
import TemplateCard from "@/components/TemplateCard";
import { allTemplates, categories } from "@/lib/templates";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return allTemplates.filter((t) => {
      const matchesSearch = search === "" || t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || t.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative pt-20 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12121a] border border-[#1e1e2e] text-sm text-zinc-400 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {allTemplates.length} production-ready templates
            </div>
            <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Build on{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">Solana</span>
              <br />
              <span className="text-zinc-500">in seconds</span>
            </h1>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              Production-ready project templates for DeFi, NFT, Gaming, and more. Copy the code and ship your Solana project today.
            </p>
            <div className="max-w-xl mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 rounded-2xl blur-xl" />
              <div className="relative flex items-center bg-[#12121a] border border-[#1e1e2e] rounded-2xl px-5 py-4 focus-within:border-cyan-500/30 transition-colors">
                <svg className="w-5 h-5 text-zinc-600 mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search templates... (swap, nft, staking, perps...)"
                  className="flex-1 bg-transparent text-white text-lg outline-none placeholder-zinc-600" />
                {search && (
                  <button onClick={() => setSearch("")} className="text-zinc-600 hover:text-zinc-400 ml-2">✕</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button key={cat.name} onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat.name ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    : "text-zinc-500 hover:text-zinc-300 border border-transparent hover:border-[#1e1e2e]"
                }`}>
                {cat.name}
                <span className={`text-xs px-1.5 py-0.5 rounded-md ${activeCategory === cat.name ? "bg-cyan-500/20" : "bg-[#1e1e2e]"}`}>{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((template, i) => (
                <TemplateCard key={template.slug} template={template} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-zinc-600 text-lg">No templates found</p>
              <button onClick={() => { setSearch(""); setActiveCategory("All"); }} className="mt-4 text-cyan-400 hover:text-cyan-300 text-sm">Clear filters</button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e1e2e] px-6 py-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-black text-xs">Z</div>
            <span className="text-sm text-zinc-600">ZAI SOL — Built for Solana builders</span>
          </div>
          <span className="text-xs text-zinc-700">© 2026</span>
        </div>
      </footer>
    </div>
  );
}
