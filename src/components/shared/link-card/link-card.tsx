import type { ReactNode } from "react";
import Link from "next/link";
import { Card, CardDescription, CardTitle } from "@fradelli/ui/card";
import { linkCardStyles } from "./link-card.styles";

type LinkCardProps = Readonly<{
  href: string;
  title: string;
  /** The tile on the left, usually a `Marker`. */
  marker: ReactNode;
  description: ReactNode;
}>;

/** A card that opens a page; the whole card is the link. */
function LinkCard({ href, title, marker, description }: LinkCardProps) {
  return (
    <Card surface="solid" size="sm" className={linkCardStyles.root}>
      <div className={linkCardStyles.row}>
        {marker}
        <div className={linkCardStyles.content}>
          <CardTitle className={linkCardStyles.heading}>
            <h2>
              <Link href={href} className={linkCardStyles.link}>
                {title}
              </Link>
            </h2>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </div>
    </Card>
  );
}

export { LinkCard };
export type { LinkCardProps };
