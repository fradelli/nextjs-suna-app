import { Card } from "@fradelli/ui/card";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import {
  activeBrandVariantId,
  brandVariants,
  type BrandVariantId,
} from "@/config/brand";
import { BrandLockup, BrandMark, BrandName } from "@/components/shared/brand";
import {
  PageHeader,
  PageTitle,
} from "@/components/shared/page-header/page-header";
import { PageLayout } from "@/components/shared/page-layout/page-layout";

export const metadata: Metadata = {
  title: "Galeria da marca Suna",
  description:
    "Referência interna da geometria, composições, tamanhos e variantes da marca Suna.",
  robots: {
    follow: false,
    index: false,
  },
};

const markSizes = [16, 24, 36, 48, 96] as const;

function VariantSection({
  variantId,
}: Readonly<{ variantId: BrandVariantId }>) {
  const variant = brandVariants[variantId];
  const isActive = variantId === activeBrandVariantId;

  return (
    <Card data-brand-gallery-variant={variantId} data-brand-variant={variantId}>
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="fd-text-interface text-muted-foreground">
            {isActive ? "Variante ativa" : "Fixture de validação"}
          </p>
          <h2 className="fd-text-card">{variant.id}</h2>
          <p className="fd-text-interface mt-1 text-muted-foreground">
            Arte: {variant.artworkId} · Tratamento padrão:{" "}
            {variant.defaultTreatment}
          </p>
        </div>
        <BrandLockup
          aria-label={`Marca ${variant.displayName}`}
          markSize={48}
          variantId={variantId}
        />
      </header>

      <div className="mt-6 grid gap-6">
        <article
          className="rounded-xl border border-border bg-background p-5 text-foreground"
          data-brand-gallery-surface="flat-dark"
          data-brand-scheme="dark"
          data-brand-variant={variantId}
        >
          <h3 className="text-sm font-semibold">
            Flat sobre superfície escura
          </h3>
          <div className="mt-8 flex min-h-40 flex-wrap items-center justify-center gap-8">
            <BrandLockup markSize={48} treatment="flat" variantId={variantId} />
            <BrandLockup
              markSize={64}
              orientation="stacked"
              treatment="flat"
              variantId={variantId}
            />
          </div>
        </article>

        <article
          className="rounded-xl border border-sandicts-brand/30 bg-sandicts-brand-surface p-5 text-sandicts-brand"
          data-brand-gallery-surface="flat-light"
          data-brand-scheme="light"
          data-brand-variant={variantId}
        >
          <h3 className="text-sm font-semibold">
            Flat sobre superfície clara/inversa
          </h3>
          <div className="mt-8 flex min-h-40 flex-wrap items-center justify-center gap-8">
            <BrandLockup markSize={48} treatment="flat" variantId={variantId} />
            <BrandLockup
              markSize={64}
              orientation="stacked"
              treatment="flat"
              variantId={variantId}
            />
          </div>
        </article>
      </div>

      <article
        className="mt-6 overflow-hidden rounded-xl border border-sandicts-brand/30 bg-background p-5 text-foreground"
        data-brand-scheme="dark"
        data-brand-variant={variantId}
      >
        <h3 className="text-sm font-semibold">Expressive</h3>
        <div
          className="mt-5 flex min-h-52 items-center justify-center rounded-lg"
          style={
            {
              background:
                "radial-gradient(circle, var(--sandicts-brand-glow), transparent 68%)",
            } as CSSProperties
          }
        >
          <BrandLockup
            markSize={96}
            orientation="stacked"
            treatment="expressive"
            variantId={variantId}
          />
        </div>
      </article>

      <article className="mt-6 rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold">Escala mínima</h3>
        <div className="mt-5 flex flex-wrap items-end gap-6">
          {markSizes.map((size) => (
            <figure
              className="grid min-w-16 justify-items-center gap-2"
              key={size}
            >
              <BrandMark
                label={`Símbolo Suna em ${size}px`}
                size={size}
                variantId={variantId}
              />
              <figcaption className="text-xs text-muted-foreground">
                {size}px
              </figcaption>
            </figure>
          ))}
        </div>
      </article>

      <article className="mt-6 rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold">Primitivos</h3>
        <div className="mt-5 flex flex-wrap items-center gap-8">
          <BrandMark
            label={`Símbolo ${variant.displayName}`}
            size={48}
            variantId={variantId}
          />
          <BrandName variantId={variantId} />
          <BrandLockup markSize={48} variantId={variantId} />
        </div>
      </article>
    </Card>
  );
}

export default function BrandGalleryPage() {
  const variantIds = Object.keys(brandVariants) as BrandVariantId[];

  return (
    <main className="min-h-dvh p-4 text-foreground md:p-6">
      <PageLayout aria-labelledby="brand-gallery-title">
        <PageHeader
          title={
            <PageTitle id="brand-gallery-title">
              Galeria da marca Suna
            </PageTitle>
          }
          description="A geometria abaixo é compartilhada por runtime, favicon, imagens sociais e protótipos. A variante de celebração existe somente para provar a propagação da configuração."
        />
        {variantIds.map((variantId) => (
          <VariantSection key={variantId} variantId={variantId} />
        ))}
      </PageLayout>
    </main>
  );
}
