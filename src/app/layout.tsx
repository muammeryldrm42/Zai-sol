import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAI SOL — Solana Project Templates",
  description: "Production-ready Solana project templates. Swap DEX, NFT Marketplace, Token Launchpad, and more. Copy, customize, deploy.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="noise-bg" />
        <div className="grid-bg" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
