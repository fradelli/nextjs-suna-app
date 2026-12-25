import type { ReactNode } from "react";

type SectionHeaderProps = Readonly<{
  /** Names the section through `aria-labelledby`. */
  id: string;
  title: ReactNode;
  description?: ReactNode;
}>;

/** The title of a section inside a page, one size for every section. */
function SectionHeader({ id, title, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-1">
      <h2 id={id} className="fd-text-card">
        {title}
      </h2>
      {description ? (
        <p className="fd-text-interface text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

export { SectionHeader };
export type { SectionHeaderProps };
