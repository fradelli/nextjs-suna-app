import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type PageStateAnnouncement = "polite" | "assertive";

type PageStateHeadingLevel = 1 | 2;

type PageStateProps = Readonly<{
  title: ReactNode;
  description: ReactNode;
  headingLevel: PageStateHeadingLevel;
  eyebrow?: ReactNode;
  Icon?: LucideIcon;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  announcement?: PageStateAnnouncement;
  /** `page` centers the state in the viewport; `inline` shows it in the page flow. */
  layout?: "page" | "inline";
}>;

export type { PageStateAnnouncement, PageStateHeadingLevel, PageStateProps };
