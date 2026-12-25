"use client";

import { RotateCw, House, ShieldAlert, UserRoundCheck } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { PageState } from "@/components/shared/page-state/page-state";
import { LoadError } from "@/components/shared/route-error/route-error";
import { Button } from "@fradelli/ui/button";
import type { AuthSessionLifecycle } from "@/lib/auth/auth-session.types";
import { APP_ROUTES } from "@/lib/routes/app-routes";

type AuthSessionStateProps = Readonly<{
  lifecycle: Exclude<
    AuthSessionLifecycle,
    { status: "checking" | "unauthenticated" | "expired" | "forbidden" }
  >;
  onRetry: () => void;
}>;

function AuthSessionState({ lifecycle, onRetry }: AuthSessionStateProps) {
  const t = useTranslations("SignIn.states");

  if (lifecycle.status === "authenticated") {
    return (
      <PageState
        headingLevel={2}
        Icon={UserRoundCheck}
        title={t("authenticated.title")}
        description={t("authenticated.description")}
        primaryAction={
          <Button asChild>
            <Link href={APP_ROUTES.public.home}>
              <House aria-hidden="true" />
              {t("authenticated.action")}
            </Link>
          </Button>
        }
      />
    );
  }

  const homeAction = (
    <Button asChild variant="outline">
      <Link href={APP_ROUTES.public.home}>
        <House aria-hidden="true" />
        {t("publicAction")}
      </Link>
    </Button>
  );

  if (lifecycle.status === "recoverable-error") {
    const isRateLimited = lifecycle.reason === "rate-limited";

    return (
      <LoadError
        title={t("verificationFailed.title")}
        description={
          isRateLimited
            ? t("rateLimited.description")
            : t("verificationFailed.description")
        }
        actions={
          <>
            {isRateLimited ? null : (
              <Button type="button" onClick={onRetry}>
                <RotateCw aria-hidden="true" />
                {t("verificationFailed.action")}
              </Button>
            )}
            {homeAction}
          </>
        }
      />
    );
  }

  if (lifecycle.reason === "disabled") {
    return (
      <PageState
        announcement="polite"
        headingLevel={2}
        Icon={ShieldAlert}
        title={t("unavailable.title")}
        description={t("disabled.description")}
        secondaryAction={homeAction}
      />
    );
  }

  return (
    <LoadError
      title={t("unavailable.title")}
      description={t("unavailable.description")}
      actions={
        <>
          <Button type="button" onClick={onRetry}>
            <RotateCw aria-hidden="true" />
            {t("unavailable.action")}
          </Button>
          {homeAction}
        </>
      }
    />
  );
}

export { AuthSessionState };
