"use client";
import { useState, useEffect } from "react";

interface TokenInfo {
  symbol: string;
  name: string;
  mint: string;
  decimals: number;
  price: number;
}

const POPULAR_TOKENS: TokenInfo[] = [
  { symbol: "SOL", name: "Solana", mint: "So11111111111111111111111111111111111111112", decimals: 9, price: 178.45 },
  { symbol: "USDC", name: "USD Coin", mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", decimals: 6, price: 1.0 },
  { symbol: "RAY", name: "Raydium", mint: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R", decimals: 6, price: 2.34 },
  { symbol: "BONK", name: "Bonk", mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", decimals: 5, price: 0.0000234 },
];

export default function SwapInterface() {
  const [fromToken, setFromToken] = useState<TokenInfo>(POPULAR_TOKENS[0]);
  const [toToken, setToToken] = useState<TokenInfo>(POPULAR_TOKENS[1]);
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [slippage, setSlippage] = useState(0.5);
  const [loading, setLoading] = useState(false);

  const exchangeRate = fromToken.price / toToken.price;

  useEffect(() => {
    if (fromAmount && !isNaN(Number(fromAmount))) {
      setToAmount((Number(fromAmount) * exchangeRate).toFixed(6));
    } else {
      setToAmount("");
    }
  }, [fromAmount, fromToken, toToken, exchangeRate]);

  const handleSwap = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://quote-api.jup.ag/v6/quote?inputMint=${fromToken.mint}&outputMint=${toToken.mint}&amount=${Number(fromAmount) * 10 ** fromToken.decimals}&slippageBps=${slippage * 100}`
      );
      const quoteResponse = await response.json();

      const swapResponse = await fetch("https://quote-api.jup.ag/v6/swap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quoteResponse,
          userPublicKey: "YOUR_WALLET_PUBLIC_KEY",
          wrapAndUnwrapSol: true,
        }),
      });
      const { swapTransaction } = await swapResponse.json();
      console.log("Swap transaction:", swapTransaction);
    } catch (error) {
      console.error("Swap failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Swap</h2>

        {/* From Token */}
        <div className="bg-[#0a0a0f] rounded-xl p-4 mb-1">
          <div className="flex justify-between mb-2 text-sm text-zinc-500">
            <span>You pay</span>
            <span>Balance: 0.00</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              placeholder="0.00"
              className="flex-1 bg-transparent text-2xl font-medium text-white outline-none"
            />
            <span className="px-3 py-1.5 bg-[#1e1e2e] rounded-full text-sm font-medium">
              {fromToken.symbol}
            </span>
          </div>
        </div>

        {/* Swap Direction */}
        <div className="flex justify-center -my-3 relative z-10">
          <button
            onClick={() => {
              setFromToken(toToken);
              setToToken(fromToken);
              setFromAmount(toAmount);
            }}
            className="bg-[#1e1e2e] border border-[#2e2e4e] rounded-xl p-2.5 hover:border-cyan-500/30 transition-all group"
          >
            <svg className="w-4 h-4 text-cyan-400 group-hover:rotate-180 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>

        {/* To Token */}
        <div className="bg-[#0a0a0f] rounded-xl p-4">
          <div className="text-sm text-zinc-500 mb-2">You receive</div>
          <div className="flex items-center gap-3">
            <p className="flex-1 text-2xl font-medium text-white">{toAmount || "0.00"}</p>
            <span className="px-3 py-1.5 bg-[#1e1e2e] rounded-full text-sm font-medium">
              {toToken.symbol}
            </span>
          </div>
        </div>

        {/* Swap Info */}
        <div className="mt-4 space-y-2 text-sm text-zinc-400">
          <div className="flex justify-between">
            <span>Rate</span>
            <span>1 {fromToken.symbol} = {exchangeRate.toFixed(6)} {toToken.symbol}</span>
          </div>
          <div className="flex justify-between">
            <span>Slippage</span>
            <span>{slippage}%</span>
          </div>
        </div>

        <button
          onClick={handleSwap}
          disabled={!fromAmount || loading}
          className="w-full mt-6 py-4 rounded-xl font-semibold text-black bg-gradient-to-r from-cyan-400 to-cyan-300 disabled:opacity-40 transition-all"
        >
          {loading ? "Swapping..." : !fromAmount ? "Enter an amount" : "Swap"}
        </button>
      </div>
    </div>
  );
}
