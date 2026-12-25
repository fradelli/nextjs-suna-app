import {
  Building2,
  CalendarCheck,
  CalendarDays,
  Clock,
  CreditCard,
  House,
  Search,
  Store,
  MapPin,
  LayoutGrid,
  CircleUserRound,
  UsersRound,
} from "lucide-react";
import { APP_ROUTES, createOrganizationRoutes } from "@/lib/routes/app-routes";
import type {
  OrganizationNavigationCapabilities,
  ShellNavigationItem,
} from "./navigation.types";

type PlayerNavigationLabels = Readonly<{
  courts: string;
  home: string;
  openMatches: string;
  profile: string;
  reservations: string;
}>;

type OrganizationNavigationLabels = Readonly<{
  availability: string;
  calendar: string;
  courts: string;
  dashboard: string;
  members: string;
  payments: string;
  profile: string;
  reservations: string;
  units: string;
}>;

function createPlayerNavigationItems(
  labels: PlayerNavigationLabels,
): readonly ShellNavigationItem[] {
  return [
    {
      id: "home",
      label: labels.home,
      href: APP_ROUTES.player.home,
      Icon: House,
      match: "exact",
    },
    {
      id: "courts",
      label: labels.courts,
      href: APP_ROUTES.player.courts,
      Icon: Search,
    },
    {
      id: "reservations",
      label: labels.reservations,
      href: APP_ROUTES.player.reservations,
      Icon: CalendarCheck,
    },
    {
      id: "open-matches",
      label: labels.openMatches,
      href: APP_ROUTES.player.openMatches,
      Icon: UsersRound,
    },
    {
      id: "profile",
      label: labels.profile,
      href: APP_ROUTES.player.profile,
      Icon: CircleUserRound,
    },
  ];
}

function createOrganizationNavigationItems(
  organizationSlug: string,
  labels: OrganizationNavigationLabels,
  capabilities: OrganizationNavigationCapabilities = {},
): readonly ShellNavigationItem[] {
  const routes = createOrganizationRoutes(organizationSlug);

  return [
    {
      id: "dashboard",
      label: labels.dashboard,
      href: routes.root,
      Icon: LayoutGrid,
      match: "exact",
    },
    {
      id: "calendar",
      label: labels.calendar,
      href: routes.calendar,
      Icon: CalendarDays,
    },
    {
      id: "reservations",
      label: labels.reservations,
      href: routes.reservations,
      Icon: CalendarCheck,
    },
    ...(capabilities.units
      ? [
          {
            id: "units",
            label: labels.units,
            href: routes.units,
            Icon: Store,
          },
        ]
      : []),
    {
      id: "courts",
      label: labels.courts,
      href: routes.courts,
      Icon: MapPin,
    },
    {
      id: "availability",
      label: labels.availability,
      href: routes.availability,
      Icon: Clock,
    },
    {
      id: "payments",
      label: labels.payments,
      href: routes.payments,
      Icon: CreditCard,
    },
    {
      id: "profile",
      label: labels.profile,
      href: routes.profile,
      Icon: Building2,
    },
    ...(capabilities.members
      ? [
          {
            id: "members",
            label: labels.members,
            href: routes.members,
            Icon: UsersRound,
          },
        ]
      : []),
  ] satisfies readonly ShellNavigationItem[];
}

export { createOrganizationNavigationItems, createPlayerNavigationItems };
export type { OrganizationNavigationLabels, PlayerNavigationLabels };
