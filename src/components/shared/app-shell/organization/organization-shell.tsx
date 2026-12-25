"use client";

import { useTranslations } from "next-intl";
import { createOrganizationRoutes } from "@/lib/routes/app-routes";
import { AuthenticatedShell } from "../frame/authenticated-shell";
import { createOrganizationNavigationItems } from "../navigation/navigation.constants";
import type { OrganizationShellProps } from "./organization-shell.types";

function OrganizationShell({
  children,
  organizationSlug,
  organizationLabel,
  capabilities,
  contexts,
}: OrganizationShellProps) {
  const navigationT = useTranslations("Navigation.organization");
  const shellT = useTranslations("OrganizationShell");
  const navigationItems = createOrganizationNavigationItems(
    organizationSlug,
    {
      availability: navigationT("availability"),
      calendar: navigationT("calendar"),
      courts: navigationT("courts"),
      dashboard: navigationT("dashboard"),
      members: navigationT("members"),
      payments: navigationT("payments"),
      profile: navigationT("profile"),
      reservations: navigationT("reservations"),
      units: navigationT("units"),
    },
    capabilities,
  );

  return (
    <AuthenticatedShell
      contexts={
        contexts ?? [
          {
            id: organizationSlug,
            kind: "organization",
            label: organizationLabel ?? shellT("defaultContextLabel"),
            detail: shellT("contextDetail"),
            homeHref: createOrganizationRoutes(organizationSlug).root,
            current: true,
          },
        ]
      }
      navigationItems={navigationItems}
      navigationLabel={shellT("ariaLabel")}
    >
      {children}
    </AuthenticatedShell>
  );
}

export { OrganizationShell };
