"use client";

import { Ellipsis, LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { ControlTooltip } from "@/components/shared/control-tooltip/control-tooltip";
import { Popover } from "@fradelli/ui/popover";
import { Button } from "@fradelli/ui/button";
import { PendingButton } from "@fradelli/ui/pending-button";
import { useSignOut } from "@/features/auth/hooks/use-sign-out";
import { useOptionalAuthSession } from "@/lib/auth/auth-session-provider";
import type { AuthenticatedAccountSummary } from "@/lib/auth/auth-session.types";
import { accountMenuStyles } from "./account-menu.styles";

type AccountMenuProps = Readonly<{
  /** The area or Organization in use, shown with the account. */
  contextLabel?: string;
}>;

function AccountMenu({ contextLabel }: AccountMenuProps) {
  const authSession = useOptionalAuthSession();

  if (authSession?.lifecycle.status !== "authenticated") {
    return null;
  }

  return (
    <AuthenticatedAccountMenu
      account={authSession.lifecycle.account}
      contextLabel={contextLabel}
    />
  );
}

function AuthenticatedAccountMenu({
  account,
  contextLabel,
}: AccountMenuProps & Readonly<{ account: AuthenticatedAccountSummary }>) {
  const t = useTranslations("AccountMenu");
  const signOut = useSignOut();
  const accountLabel = account.displayName?.trim() || account.email;
  const failureMessage =
    signOut.failureReason === "rate-limited"
      ? t("failure.rateLimited")
      : t("failure.unavailable");

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <ControlTooltip label={t("eyebrow")}>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t("triggerLabel", { account: accountLabel })}
          >
            <Ellipsis size={14} aria-hidden="true" />
          </Button>
        </ControlTooltip>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          collisionPadding={16}
          sideOffset={8}
          className={accountMenuStyles.content}
        >
          <div className={accountMenuStyles.accountHeader}>
            <p className={accountMenuStyles.accountEyebrow}>{t("eyebrow")}</p>
            <strong className={accountMenuStyles.accountName}>
              {accountLabel}
            </strong>
            {account.displayName ? (
              <span className={accountMenuStyles.accountEmail}>
                {account.email}
              </span>
            ) : null}
            {contextLabel ? (
              <span className={accountMenuStyles.accountContext}>
                {t("context", { context: contextLabel })}
              </span>
            ) : null}
          </div>

          <div className={accountMenuStyles.separator} aria-hidden="true" />

          {signOut.isError ? (
            <p className={accountMenuStyles.error} role="alert">
              {failureMessage}
            </p>
          ) : null}

          <PendingButton
            type="button"
            variant="destructive"
            className={accountMenuStyles.signOut}
            pending={signOut.isPending}
            pendingLabel={t("signingOut")}
            onClick={() => signOut.mutate()}
          >
            <LogOut data-icon="inline-start" aria-hidden="true" />
            {t("signOut")}
          </PendingButton>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export { AccountMenu };
