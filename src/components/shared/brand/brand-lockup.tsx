import type { ComponentProps } from "react";
import { activeBrandVariantId, type BrandVariantId } from "@/config/brand";
import { cn } from "@fradelli/ui/cn";
import { BrandMark } from "./brand-mark";
import { BrandName } from "./brand-name";

type BrandLockupProps = ComponentProps<"span"> &
  Readonly<{
    markSize?: number;
    orientation?: "horizontal" | "stacked";
    variantId?: BrandVariantId;
  }>;

function BrandLockup({
  className,
  markSize = 36,
  orientation = "horizontal",
  style,
  variantId = activeBrandVariantId,
  ...props
}: BrandLockupProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center text-sandicts-brand",
        orientation === "stacked" && "flex-col",
        className,
      )}
      data-brand-lockup=""
      data-brand-orientation={orientation}
      style={{ gap: markSize / 4, ...style }}
      data-brand-variant={variantId}
    >
      <BrandMark size={markSize} variantId={variantId} />
      <BrandName
        aria-hidden={props["aria-label"] ? true : undefined}
        variantId={variantId}
      />
    </span>
  );
}

export { BrandLockup };
export type { BrandLockupProps };
