"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AccountMenu } from "../account/account-menu";
import type { AppContextOption } from "../context/app-context.types";
import { ContextSwitcher } from "../context/context-switcher";
import { getCurrentContext } from "../context/context-switcher.utils";
import { AppShellNavigation } from "../navigation/app-shell-navigation";
import type { ShellNavigationItem } from "../navigation/navigation.types";
import { AppShellFrame } from "./app-shell-frame";

type AuthenticatedShellProps = Readonly<{
  children: ReactNode;
  contexts: readonly AppContextOption[];
  navigationItems: readonly ShellNavigationItem[];
  navigationLabel: string;
}>;

function AuthenticatedShell({
  children,
  contexts,
  navigationItems,
  navigationLabel,
}: AuthenticatedShellProps) {
  const pathname = usePathname();

  return (
    <AppShellFrame
      hasBottomBar
      controls={
        <>
          <AppShellNavigation
            ariaLabel={navigationLabel}
            items={navigationItems}
            pathname={pathname}
          />
          <ContextSwitcher contexts={contexts} />
          <AccountMenu contextLabel={getCurrentContext(contexts)?.label} />
        </>
      }
    >
      {children}
    </AppShellFrame>
  );
}

export { AuthenticatedShell };
export type { AuthenticatedShellProps };
