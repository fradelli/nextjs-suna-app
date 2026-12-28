import type { ComponentProps } from "react";
import {
  activeBrandVariantId,
  getBrandVariant,
  type BrandVariantId,
} from "@/config/brand";
import { getBrandArtwork } from "@/lib/brand/brand-artwork";
import { cn } from "@fradelli/ui/cn";

type BrandMarkProps = Omit<ComponentProps<"svg">, "children"> &
  Readonly<{
    label?: string;
    size?: number;
    variantId?: BrandVariantId;
    vividOnHover?: boolean;
  }>;

function BrandMark({
  className,
  label,
  size = 36,
  variantId = activeBrandVariantId,
  vividOnHover = false,
  ...props
}: BrandMarkProps) {
  const variant = getBrandVariant(variantId);
  const artwork = getBrandArtwork(variant.artworkId);

  return (
    <svg
      {...props}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={cn(
        "shrink-0 text-sandicts-brand",
        vividOnHover && "group/brand-symbol isolate",
        className,
      )}
      data-brand-mark=""
      data-brand-variant={variantId}
      focusable="false"
      height={size}
      role={label ? "img" : undefined}
      viewBox={artwork.viewBox}
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <image
        className={
          vividOnHover
            ? "group-hover/brand-symbol:opacity-0 motion-safe:transition-opacity"
            : undefined
        }
        data-brand-hover-layer={vividOnHover ? "" : undefined}
        height={artwork.sourceHeight}
        href={artwork.source}
        width={artwork.sourceWidth}
        x="0"
        y="0"
      />
      {vividOnHover && (
        <image
          className="opacity-0 mix-blend-plus-lighter group-hover/brand-symbol:opacity-100 motion-safe:transition-opacity"
          data-brand-hover-layer=""
          height={artwork.sourceHeight}
          href={artwork.vividSource}
          width={artwork.sourceWidth}
          x="0"
          y="0"
        />
      )}
    </svg>
  );
}

export { BrandMark };
export type { BrandMarkProps };
