type BrandArtwork = Readonly<{
  id: string;
  source: string;
  vividSource: string;
  sourceHeight: number;
  sourceWidth: number;
  viewBox: string;
}>;

const brandArtworks = {
  "suna-grains": {
    id: "suna-grains",
    source: "/brand/suna-symbol.png",
    vividSource: "/brand/suna-symbol-vivid.png",
    sourceHeight: 512,
    sourceWidth: 512,
    viewBox: "93 99 326 313",
  },
} as const satisfies Record<string, BrandArtwork>;

type BrandArtworkId = keyof typeof brandArtworks;

function getBrandArtwork(artworkId: BrandArtworkId) {
  return brandArtworks[artworkId];
}

export { brandArtworks, getBrandArtwork };
export type { BrandArtwork, BrandArtworkId };
