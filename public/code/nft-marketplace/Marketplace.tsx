"use client";
import { useState } from "react";

interface NFTItem {
  mint: string;
  name: string;
  collection: string;
  price: number;
  lastSale: number;
  rarity: number;
  listed: boolean;
}

const MOCK_NFTS: NFTItem[] = [
  { mint: "NFT1...", name: "Degen Ape #4521", collection: "Degen Apes", price: 45.5, lastSale: 42.0, rarity: 156, listed: true },
  { mint: "NFT2...", name: "Mad Lad #892", collection: "Mad Lads", price: 120.0, lastSale: 115.0, rarity: 89, listed: true },
  { mint: "NFT3...", name: "Claynosaurz #2341", collection: "Claynosaurz", price: 28.5, lastSale: 25.0, rarity: 420, listed: true },
];

export default function Marketplace() {
  const [nfts] = useState<NFTItem[]>(MOCK_NFTS);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"price_asc" | "price_desc" | "rarity">("price_desc");

  const filtered = nfts
    .filter((n) => n.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === "price_asc" ? a.price - b.price : sort === "price_desc" ? b.price - a.price : a.rarity - b.rarity);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <div className="border-b border-[#1e1e2e] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            NFT Marketplace
          </h1>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search NFTs..."
            className="bg-[#12121a] border border-[#1e1e2e] rounded-xl px-4 py-2 text-sm text-white outline-none w-64"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="border-b border-[#1e1e2e] px-6 py-3">
        <div className="max-w-7xl mx-auto flex gap-8 text-sm">
          <div><span className="text-zinc-500">Floor: </span><span className="text-white font-medium">28.5 SOL</span></div>
          <div><span className="text-zinc-500">24h Vol: </span><span className="text-white font-medium">12,450 SOL</span></div>
          <div><span className="text-zinc-500">Listed: </span><span className="text-white font-medium">1,234</span></div>
          <div><span className="text-zinc-500">Owners: </span><span className="text-white font-medium">8,921</span></div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((nft) => (
            <div key={nft.mint} className="bg-[#12121a] border border-[#1e1e2e] rounded-xl overflow-hidden hover:border-purple-500/30 transition-all cursor-pointer group">
              <div className="aspect-square bg-[#1e1e2e] relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-4xl">🖼️</div>
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-zinc-300">#{nft.rarity}</div>
              </div>
              <div className="p-3">
                <p className="text-xs text-zinc-500">{nft.collection}</p>
                <p className="font-medium text-white text-sm mt-0.5">{nft.name}</p>
                <div className="flex justify-between items-center mt-2">
                  <div>
                    <p className="text-xs text-zinc-500">Price</p>
                    <p className="text-sm font-semibold text-white">{nft.price} SOL</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-500">Last Sale</p>
                    <p className="text-sm text-zinc-400">{nft.lastSale} SOL</p>
                  </div>
                </div>
                <button className="w-full mt-3 py-2 rounded-lg bg-purple-500/20 text-purple-400 text-sm font-medium hover:bg-purple-500/30 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
