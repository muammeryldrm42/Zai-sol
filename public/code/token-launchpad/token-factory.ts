import { Connection, Keypair, SystemProgram, Transaction } from "@solana/web3.js";
import { createInitializeMintInstruction, createAssociatedTokenAccountInstruction, createMintToInstruction, getAssociatedTokenAddress, TOKEN_PROGRAM_ID, MINT_SIZE } from "@solana/spl-token";

const connection = new Connection("https://api.mainnet-beta.solana.com");

export async function createToken(payer: Keypair, config: { decimals: number; totalSupply: number; name: string; symbol: string }) {
  const mintKeypair = Keypair.generate();
  const lamports = await connection.getMinimumBalanceForRentExemption(MINT_SIZE);

  const transaction = new Transaction().add(
    SystemProgram.createAccount({
      fromPubkey: payer.publicKey,
      newAccountPubkey: mintKeypair.publicKey,
      space: MINT_SIZE,
      lamports,
      programId: TOKEN_PROGRAM_ID,
    }),
    createInitializeMintInstruction(mintKeypair.publicKey, config.decimals, payer.publicKey, payer.publicKey)
  );

  const ata = await getAssociatedTokenAddress(mintKeypair.publicKey, payer.publicKey);

  transaction.add(
    createAssociatedTokenAccountInstruction(payer.publicKey, ata, payer.publicKey, mintKeypair.publicKey),
    createMintToInstruction(mintKeypair.publicKey, ata, payer.publicKey, config.totalSupply * 10 ** config.decimals)
  );

  const signature = await connection.sendTransaction(transaction, [payer, mintKeypair]);
  return { mint: mintKeypair.publicKey.toString(), signature, ata: ata.toString() };
}
