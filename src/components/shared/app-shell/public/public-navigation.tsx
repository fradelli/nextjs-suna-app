"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { NavigationItem } from "@fradelli/ui/navigation-item";
import { ControlTooltip } from "@/components/shared/control-tooltip/control-tooltip";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import { PublicAuthAction } from "./public-auth-action";

/** One destination and sign-in, so the public area keeps them in the header on phones too. */
function PublicNavigation() {
  const t = useTranslations("PublicShell");
  const isDiscovery = usePathname() === APP_ROUTES.public.discovery;

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="flex min-w-0 items-center gap-2"
    >
      <NavigationItem asChild size="icon">
        <ControlTooltip label={t("exploreCourts")}>
          <Link
            href={APP_ROUTES.public.discovery}
            aria-label={t("exploreCourts")}
            aria-current={isDiscovery ? "page" : undefined}
          >
            <Search size={14} aria-hidden="true" focusable="false" />
          </Link>
        </ControlTooltip>
      </NavigationItem>
      <PublicAuthAction />
    </nav>
  );
}

export { PublicNavigation };
