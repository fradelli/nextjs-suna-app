import type { ComponentProps } from "react";

type PageLayoutProps = Readonly<
  Pick<ComponentProps<"section">, "aria-labelledby" | "children"> & {
    /** `article` for a page about one thing; `section` otherwise. */
    as?: "section" | "article";
  }
>;

/** The column of a content page: one width and one gap between its blocks in every page. */
function PageLayout({
  as: Element = "section",
  children,
  ...props
}: PageLayoutProps) {
  return (
    <Element
      // The shell already pads the sides, so the page adds none.
      className="mx-auto flex w-full max-w-3xl flex-col gap-6 py-6"
      {...props}
    >
      {children}
    </Element>
  );
}

export { PageLayout };
export type { PageLayoutProps };
