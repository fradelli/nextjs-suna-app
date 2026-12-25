import type { ReactNode } from "react";
import { cn } from "@fradelli/ui/cn";
import { BrandLink } from "@/components/shared/brand";
import { SkipLink } from "../chrome/skip-link";
import { appShellFrameStyles } from "./app-shell-frame.styles";

type AppShellFrameProps = Readonly<{
  /** Replaces the logo link, for a page that must confirm before leaving. */
  brand?: ReactNode;
  children: ReactNode;
  /** The controls on the right of the header, navigation first. */
  controls: ReactNode;
  /** Keeps the end of the page clear of the bottom navigation on phones. */
  hasBottomBar?: boolean;
}>;

/** The structure of every area: one header, the page, and the bottom bar on phones. */
function AppShellFrame({
  brand = <BrandLink />,
  children,
  controls,
  hasBottomBar = false,
}: AppShellFrameProps) {
  return (
    <div className={appShellFrameStyles.root}>
      <SkipLink />
      <header className={appShellFrameStyles.header}>
        <div className={appShellFrameStyles.headerInner}>
          {brand}
          <div className={appShellFrameStyles.controls}>{controls}</div>
        </div>
      </header>
      <main
        id="shell-main"
        tabIndex={-1}
        className={cn(
          appShellFrameStyles.content,
          hasBottomBar && appShellFrameStyles.contentAboveBottomBar,
        )}
      >
        {children}
      </main>
    </div>
  );
}

export { AppShellFrame };
export type { AppShellFrameProps };
