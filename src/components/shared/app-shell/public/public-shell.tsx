import { AppShellFrame } from "../frame/app-shell-frame";
import { PublicNavigation } from "./public-navigation";
import type { PublicShellProps } from "./public-shell.types";

function PublicShell({ children }: PublicShellProps) {
  return (
    <AppShellFrame controls={<PublicNavigation />}>{children}</AppShellFrame>
  );
}

export { PublicShell };
