export interface TemplateFileMeta {
  name: string;
  language: string;
}

export interface Template {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  gradient: string;
  files: TemplateFileMeta[];
}

export const allTemplates: Template[] = [
  {
    slug: "swap-dex",
    name: "Swap DEX",
    description:
      "Token swap interface with real-time price feeds, slippage control, and Jupiter aggregation",
    category: "DeFi",
    icon: "↔️",
    gradient: "from-cyan-500/20 to-blue-500/20",
    files: [
      { name: "SwapInterface.tsx", language: "tsx" },
      { name: "jupiter-api.ts", language: "typescript" },
    ],
  },
  {
    slug: "nft-marketplace",
    name: "NFT Marketplace",
    description:
      "Full-featured NFT marketplace with listings, bidding, collection pages, and Metaplex integration",
    category: "NFT",
    icon: "🖼️",
    gradient: "from-purple-500/20 to-pink-500/20",
    files: [
      { name: "Marketplace.tsx", language: "tsx" },
      { name: "metaplex-utils.ts", language: "typescript" },
    ],
  },
  {
    slug: "token-launchpad",
    name: "Token Launchpad",
    description:
      "Token launch platform with bonding curves, fair launch mechanics, and liquidity pool creation",
    category: "DeFi",
    icon: "🚀",
    gradient: "from-orange-500/20 to-yellow-500/20",
    files: [
      { name: "LaunchpadPage.tsx", language: "tsx" },
      { name: "token-factory.ts", language: "typescript" },
    ],
  },
  {
    slug: "staking-dashboard",
    name: "Staking Dashboard",
    description:
      "Liquid staking interface with APY tracking, validator selection, and reward analytics",
    category: "DeFi",
    icon: "📊",
    gradient: "from-green-500/20 to-emerald-500/20",
    files: [{ name: "StakingDashboard.tsx", language: "tsx" }],
  },
  {
    slug: "portfolio-tracker",
    name: "Portfolio Tracker",
    description:
      "Real-time portfolio analytics with PnL tracking, token holdings, DeFi positions, and transaction history",
    category: "Analytics",
    icon: "📈",
    gradient: "from-blue-500/20 to-indigo-500/20",
    files: [{ name: "Portfolio.tsx", language: "tsx" }],
  },
  {
    slug: "perps-trading",
    name: "Perps Trading Dashboard",
    description:
      "Perpetual futures trading interface with order book, position management, and leverage controls",
    category: "Trading",
    icon: "📉",
    gradient: "from-red-500/20 to-orange-500/20",
    files: [{ name: "PerpsTrading.tsx", language: "tsx" }],
  },
  {
    slug: "borrow-lend",
    name: "Borrow / Lend Protocol",
    description:
      "Lending protocol interface with supply/borrow markets, health factor monitoring, and liquidation alerts",
    category: "DeFi",
    icon: "🏦",
    gradient: "from-teal-500/20 to-cyan-500/20",
    files: [{ name: "LendingDashboard.tsx", language: "tsx" }],
  },
  {
    slug: "dao-voting",
    name: "DAO Voting Interface",
    description:
      "Governance platform with proposal creation, voting, delegation, and treasury management on Realms",
    category: "Governance",
    icon: "🗳️",
    gradient: "from-violet-500/20 to-purple-500/20",
    files: [{ name: "DAOGovernance.tsx", language: "tsx" }],
  },
  {
    slug: "token-creator",
    name: "Token Creator / Deployer",
    description:
      "No-code SPL token creator with metadata, supply management, and authority controls",
    category: "Tools",
    icon: "🪙",
    gradient: "from-amber-500/20 to-yellow-500/20",
    files: [{ name: "TokenCreator.tsx", language: "tsx" }],
  },
  {
    slug: "airdrop-claim",
    name: "Airdrop Claim Page",
    description:
      "Token airdrop claim interface with eligibility checker, Merkle proof verification, and vesting schedule",
    category: "Tools",
    icon: "🎁",
    gradient: "from-pink-500/20 to-rose-500/20",
    files: [{ name: "AirdropClaim.tsx", language: "tsx" }],
  },
  {
    slug: "wallet-analytics",
    name: "Wallet Analytics",
    description:
      "Deep wallet analysis with token flow visualization, whale tracking, and on-chain activity scoring",
    category: "Analytics",
    icon: "🔍",
    gradient: "from-sky-500/20 to-blue-500/20",
    files: [{ name: "WalletAnalytics.tsx", language: "tsx" }],
  },
  {
    slug: "dca-bot",
    name: "DCA Bot UI",
    description:
      "Dollar-cost averaging interface with scheduling, token selection, and performance tracking via Jupiter DCA",
    category: "Trading",
    icon: "🤖",
    gradient: "from-lime-500/20 to-green-500/20",
    files: [{ name: "DCABot.tsx", language: "tsx" }],
  },
  {
    slug: "liquidity-pool",
    name: "Liquidity Pool Manager",
    description:
      "LP management dashboard with pool creation, position tracking, fee analytics, and impermanent loss calc",
    category: "DeFi",
    icon: "💧",
    gradient: "from-blue-500/20 to-cyan-500/20",
    files: [{ name: "LiquidityManager.tsx", language: "tsx" }],
  },
  {
    slug: "bridge-interface",
    name: "Bridge Interface",
    description:
      "Cross-chain bridge UI supporting Wormhole and deBridge with fee estimation and transaction tracking",
    category: "DeFi",
    icon: "🌉",
    gradient: "from-indigo-500/20 to-violet-500/20",
    files: [{ name: "BridgeUI.tsx", language: "tsx" }],
  },
  {
    slug: "token-vesting",
    name: "SPL Token Vesting Dashboard",
    description:
      "Token vesting management with linear/cliff schedules, beneficiary tracking, and claim interface",
    category: "Tools",
    icon: "⏰",
    gradient: "from-emerald-500/20 to-teal-500/20",
    files: [{ name: "VestingDashboard.tsx", language: "tsx" }],
  },
  {
    slug: "dex-aggregator",
    name: "DEX Aggregator",
    description:
      "Multi-DEX aggregator showing best routes across Raydium, Orca, Jupiter with split routing",
    category: "DeFi",
    icon: "🔀",
    gradient: "from-fuchsia-500/20 to-pink-500/20",
    files: [{ name: "DEXAggregator.tsx", language: "tsx" }],
  },
  {
    slug: "gaming-platform",
    name: "Solana Gaming Platform",
    description:
      "Gaming hub with on-chain achievements, token rewards, leaderboards, and NFT inventory integration",
    category: "Gaming",
    icon: "🎮",
    gradient: "from-yellow-500/20 to-orange-500/20",
    files: [{ name: "GamingPlatform.tsx", language: "tsx" }],
  },
  {
    slug: "meme-token-launchpad",
    name: "Meme Token Launchpad",
    description:
      "Pump.fun style meme token launcher with bonding curves, live chat, and graduated liquidity",
    category: "Meme",
    icon: "🐸",
    gradient: "from-green-500/20 to-lime-500/20",
    files: [{ name: "MemeLaunchpad.tsx", language: "tsx" }],
  },
];

export const categories = [
  { name: "All", count: allTemplates.length },
  ...Array.from(new Set(allTemplates.map((t) => t.category))).map((cat) => ({
    name: cat,
    count: allTemplates.filter((t) => t.category === cat).length,
  })),
];
