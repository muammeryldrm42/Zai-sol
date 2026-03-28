const JUPITER_API = "https://quote-api.jup.ag/v6";

export interface QuoteParams {
  inputMint: string;
  outputMint: string;
  amount: number;
  slippageBps?: number;
}

export async function getQuote(params: QuoteParams) {
  const searchParams = new URLSearchParams({
    inputMint: params.inputMint,
    outputMint: params.outputMint,
    amount: params.amount.toString(),
    slippageBps: (params.slippageBps || 50).toString(),
  });
  const response = await fetch(`${JUPITER_API}/quote?${searchParams}`);
  if (!response.ok) throw new Error("Failed to get quote");
  return response.json();
}

export async function executeSwap(quoteResponse: any, userPublicKey: string) {
  const response = await fetch(`${JUPITER_API}/swap`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      quoteResponse,
      userPublicKey,
      wrapAndUnwrapSol: true,
      dynamicComputeUnitLimit: true,
      prioritizationFeeLamports: "auto",
    }),
  });
  return response.json();
}

export async function getTokenPrice(mint: string): Promise<number> {
  const response = await fetch(`https://price.jup.ag/v4/price?ids=${mint}`);
  const data = await response.json();
  return data.data[mint]?.price || 0;
}
