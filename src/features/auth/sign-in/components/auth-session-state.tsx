"use client";

import {
  RotateCw,
  House,
  ShieldAlert,
  UserRoundCheck,
  CircleAlert,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { PageState } from "@/components/shared/page-state/page-state";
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

  if (lifecycle.status === "recoverable-error") {
    return (
      <PageState
        announcement="polite"
        headingLevel={2}
        Icon={CircleAlert}
        title={t("verificationFailed.title")}
        description={
          lifecycle.reason === "rate-limited"
            ? t("rateLimited.description")
            : t("verificationFailed.description")
        }
        primaryAction={
          lifecycle.reason === "rate-limited" ? undefined : (
            <Button onClick={onRetry}>
              <RotateCw aria-hidden="true" />
              {t("verificationFailed.action")}
            </Button>
          )
        }
        secondaryAction={
          <Button asChild variant="outline">
            <Link href={APP_ROUTES.public.home}>
              <House aria-hidden="true" />
              {t("publicAction")}
            </Link>
          </Button>
        }
      />
    );
  }

  return (
    <PageState
      announcement="polite"
      headingLevel={2}
      Icon={ShieldAlert}
      title={t("unavailable.title")}
      description={
        lifecycle.reason === "disabled"
          ? t("disabled.description")
          : t("unavailable.description")
      }
      primaryAction={
        lifecycle.reason === "disabled" ? undefined : (
          <Button onClick={onRetry}>
            <RotateCw aria-hidden="true" />
            {t("unavailable.action")}
          </Button>
        )
      }
      secondaryAction={
        <Button asChild variant="outline">
          <Link href={APP_ROUTES.public.home}>
            <House aria-hidden="true" />
            {t("publicAction")}
          </Link>
        </Button>
      }
    />
  );
}

export { AuthSessionState };
