import type { BrandArtworkId } from "../lib/brand/brand-artwork";

type BrandThemeTokens = Readonly<{
  brand: string;
  brandForeground: string;
  brandSurface: string;
}>;

type BrandVariant = Readonly<{
  artworkId: BrandArtworkId;
  displayName: string;
  id: string;
  theme: Readonly<{
    dark: BrandThemeTokens;
    light: BrandThemeTokens;
  }>;
}>;

const brandVariants = {
  default: {
    artworkId: "suna-grains",
    displayName: "suna",
    id: "default",
    theme: {
      dark: {
        brand: "oklch(0.769 0.188 70.08)",
        brandForeground: "oklch(0.279 0.077 45.635)",
        brandSurface: "oklch(0.279 0.077 45.635)",
      },
      light: {
        brand: "oklch(0.555 0.163 48.998)",
        brandForeground: "oklch(0.987 0.022 95.277)",
        brandSurface: "oklch(0.987 0.022 95.277)",
      },
    },
  },
  "celebration-fixture": {
    artworkId: "suna-grains",
    displayName: "suna",
    id: "celebration-fixture",
    theme: {
      dark: {
        brand: "oklch(0.707 0.165 254.624)",
        brandForeground: "oklch(0.282 0.091 267.935)",
        brandSurface: "oklch(0.282 0.091 267.935)",
      },
      light: {
        brand: "oklch(0.546 0.245 262.881)",
        brandForeground: "oklch(0.97 0.014 254.604)",
        brandSurface: "oklch(0.932 0.032 255.585)",
      },
    },
  },
} as const satisfies Record<string, BrandVariant>;

type BrandVariantId = keyof typeof brandVariants;

const activeBrandVariantId = "default" satisfies BrandVariantId;
const activeBrandVariant = brandVariants[activeBrandVariantId];

function getBrandVariant(variantId: BrandVariantId = activeBrandVariantId) {
  return brandVariants[variantId];
}

export {
  activeBrandVariant,
  activeBrandVariantId,
  brandVariants,
  getBrandVariant,
};
export type { BrandThemeTokens, BrandVariant, BrandVariantId };
