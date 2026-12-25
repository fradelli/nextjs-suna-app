import type { LucideIcon } from "lucide-react";

type NavigationMatch = "exact" | "prefix";

type ShellNavigationItem = Readonly<{
  id: string;
  label: string;
  href: string;
  Icon: LucideIcon;
  match?: NavigationMatch;
}>;

type OrganizationNavigationCapabilities = Readonly<{
  units?: boolean;
  members?: boolean;
}>;

type ShellNavigationProps = Readonly<{
  ariaLabel: string;
  items: readonly ShellNavigationItem[];
  pathname: string;
}>;

export type {
  NavigationMatch,
  OrganizationNavigationCapabilities,
  ShellNavigationItem,
  ShellNavigationProps,
};
