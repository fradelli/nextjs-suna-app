import Link from "next/link";
import { NavigationItem } from "@fradelli/ui/navigation-item";
import { ControlTooltip } from "@/components/shared/control-tooltip/control-tooltip";
import { appShellNavigationStyles } from "./app-shell-navigation.styles";
import type { ShellNavigationProps } from "./navigation.types";
import { getActiveNavigationItem } from "./navigation.utils";

function AppShellNavigation({
  ariaLabel,
  items,
  pathname,
}: ShellNavigationProps) {
  const activeItem = getActiveNavigationItem(pathname, items);

  return (
    <nav aria-label={ariaLabel} className={appShellNavigationStyles.root}>
      <ul className={appShellNavigationStyles.list}>
        {items.map(({ id, href, Icon, label }) => (
          <li key={id} className={appShellNavigationStyles.item}>
            <NavigationItem asChild size="icon">
              <ControlTooltip label={label}>
                <Link
                  href={href}
                  aria-label={label}
                  aria-current={activeItem?.id === id ? "page" : undefined}
                >
                  <Icon size={14} aria-hidden="true" focusable="false" />
                </Link>
              </ControlTooltip>
            </NavigationItem>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { AppShellNavigation };
