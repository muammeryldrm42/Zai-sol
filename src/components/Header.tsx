"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 glass border-b border-[#1e1e2e]/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-black text-sm shadow-lg shadow-cyan-500/20">
            Z
          </div>
          <span className="text-lg font-bold text-white tracking-tight">
            ZAI<span className="text-cyan-400 ml-1">SOL</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm text-zinc-400 hover:text-white transition-colors">Templates</Link>
          <a href="https://solana.com/docs" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-white transition-colors">Solana Docs</a>
        </nav>
      </div>
    </header>
  );
}
