import { Connection, PublicKey } from "@solana/web3.js";
import { Metaplex } from "@metaplex-foundation/js";

const connection = new Connection("https://api.mainnet-beta.solana.com");
const metaplex = Metaplex.make(connection);

export async function fetchNFTsByOwner(owner: string) {
  const ownerKey = new PublicKey(owner);
  const nfts = await metaplex.nfts().findAllByOwner({ owner: ownerKey });
  return Promise.all(
    nfts.map(async (nft) => {
      const metadata = await fetch(nft.uri).then((r) => r.json());
      return {
        mint: nft.address.toString(),
        name: nft.name,
        image: metadata.image,
        collection: nft.collection?.address.toString() || "Unknown",
        attributes: metadata.attributes || [],
      };
    })
  );
}

export async function fetchCollectionFloor(collectionMint: string) {
  const response = await fetch(
    `https://api-mainnet.magiceden.dev/v2/collections/${collectionMint}/stats`
  );
  const data = await response.json();
  return {
    floorPrice: data.floorPrice / 1e9,
    listedCount: data.listedCount,
    volumeAll: data.volumeAll / 1e9,
  };
}
