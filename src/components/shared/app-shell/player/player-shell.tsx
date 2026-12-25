"use client";

import { useTranslations } from "next-intl";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import { AuthenticatedShell } from "../frame/authenticated-shell";
import { createPlayerNavigationItems } from "../navigation/navigation.constants";
import type { PlayerShellProps } from "./player-shell.types";

function PlayerShell({ children, contexts }: PlayerShellProps) {
  const navigationT = useTranslations("Navigation.player");
  const shellT = useTranslations("PlayerShell");
  const navigationItems = createPlayerNavigationItems({
    courts: navigationT("courts"),
    home: navigationT("home"),
    openMatches: navigationT("openMatches"),
    profile: navigationT("profile"),
    reservations: navigationT("reservations"),
  });

  return (
    <AuthenticatedShell
      contexts={
        contexts ?? [
          {
            id: "player",
            kind: "player",
            label: shellT("contextLabel"),
            detail: shellT("contextDetail"),
            homeHref: APP_ROUTES.player.home,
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

export { PlayerShell };
