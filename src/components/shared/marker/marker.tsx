import type { ReactNode } from "react";

type MarkerProps = Readonly<{
  /** An icon, hidden from assistive technology, or a short letter. */
  children: ReactNode;
}>;

/** The square tile beside a title: 40 px with a 20 px icon. Decorative. */
function Marker({ children }: MarkerProps) {
  return (
    <span
      aria-hidden="true"
      className="fd-text-card flex size-10 shrink-0 items-center justify-center rounded-md bg-category-yellow-subtle font-semibold text-category-yellow [&_svg]:size-5"
    >
      {children}
    </span>
  );
}

export { Marker };
export type { MarkerProps };
