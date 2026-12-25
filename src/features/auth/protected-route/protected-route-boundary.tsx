"use client";

import { RotateCw, House, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { PageState } from "@/components/shared/page-state/page-state";
import { RouteError } from "@/components/shared/route-error/route-error";
import { RouteLoading } from "@/components/shared/route-loading/route-loading";
import { Button } from "@fradelli/ui/button";
import { useAuthSession } from "@/lib/auth/auth-session-provider";
import type { AuthSessionLifecycle } from "@/lib/auth/auth-session.types";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import { createProtectedRouteSignInHref } from "@/lib/routes/protected-route-redirect";
import { protectedRouteBoundaryStyles } from "./protected-route-boundary.styles";
import type { ProtectedRouteBoundaryProps } from "./protected-route-boundary.types";

function ProtectedRouteBoundary({
  children,
  renderAuthenticatedShell,
  resourceAccess = "allowed",
}: ProtectedRouteBoundaryProps) {
  const pathname = usePathname();
  const router = useRouter();
  const redirectedHrefRef = useRef<string | null>(null);
  const { lifecycle, retrySessionVerification } = useAuthSession();

  useEffect(() => {
    if (lifecycle.status === "authenticated") {
      redirectedHrefRef.current = null;
      return;
    }

    if (
      lifecycle.status !== "unauthenticated" &&
      lifecycle.status !== "expired"
    ) {
      return;
    }

    const currentLocation = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    const signInHref = createProtectedRouteSignInHref({
      currentLocation,
      sessionExpired: lifecycle.status === "expired",
      webOrigin: new URL(window.location.origin),
    });

    if (redirectedHrefRef.current === signInHref) {
      return;
    }

    redirectedHrefRef.current = signInHref;
    router.replace(signInHref);
  }, [lifecycle.status, pathname, router]);

  if (
    lifecycle.status === "checking" ||
    lifecycle.status === "unauthenticated" ||
    lifecycle.status === "expired"
  ) {
    return <ProtectedRouteLoadingState />;
  }

  if (lifecycle.status === "recoverable-error") {
    return (
      <ProtectedRouteRecoverableState
        lifecycle={lifecycle}
        onRetry={() => void retrySessionVerification()}
      />
    );
  }

  if (lifecycle.status === "api-unavailable") {
    return (
      <ProtectedRouteUnavailableState
        lifecycle={lifecycle}
        onRetry={() => void retrySessionVerification()}
      />
    );
  }

  if (lifecycle.status === "forbidden") {
    return <ProtectedRouteAccountForbiddenState />;
  }

  if (resourceAccess === "checking") {
    return <ProtectedRouteLoadingState authorization />;
  }

  if (resourceAccess === "forbidden") {
    return renderAuthenticatedShell(<ProtectedRouteResourceForbiddenState />);
  }

  return renderAuthenticatedShell(children);
}

function ProtectedRouteLoadingState({
  authorization = false,
}: Readonly<{ authorization?: boolean }>) {
  const t = useTranslations("ProtectedRoute");

  return (
    <main id="shell-main" className={protectedRouteBoundaryStyles.minimalMain}>
      <RouteLoading
        label={
          authorization
            ? t("checkingAuthorizationLabel")
            : t("checkingSessionLabel")
        }
      />
    </main>
  );
}

function ProtectedRouteRecoverableState({
  lifecycle,
  onRetry,
}: Readonly<{
  lifecycle: Extract<AuthSessionLifecycle, { status: "recoverable-error" }>;
  onRetry: () => void;
}>) {
  const t = useTranslations("SignIn.states");

  return (
    <ProtectedRouteErrorState
      title={t("verificationFailed.title")}
      description={
        lifecycle.reason === "rate-limited"
          ? t("rateLimited.description")
          : t("verificationFailed.description")
      }
      retryLabel={t("verificationFailed.action")}
      onRetry={onRetry}
    />
  );
}

function ProtectedRouteUnavailableState({
  lifecycle,
  onRetry,
}: Readonly<{
  lifecycle: Extract<AuthSessionLifecycle, { status: "api-unavailable" }>;
  onRetry: () => void;
}>) {
  const t = useTranslations("SignIn.states");

  if (lifecycle.reason === "disabled") {
    return (
      <ProtectedRouteMinimalState
        title={t("unavailable.title")}
        description={t("disabled.description")}
        Icon={ShieldAlert}
      />
    );
  }

  return (
    <ProtectedRouteErrorState
      title={t("unavailable.title")}
      description={t("unavailable.description")}
      retryLabel={t("unavailable.action")}
      onRetry={onRetry}
    />
  );
}

function ProtectedRouteErrorState({
  description,
  onRetry,
  retryLabel,
  title,
}: Readonly<{
  description: string;
  onRetry: () => void;
  retryLabel: string;
  title: string;
}>) {
  const t = useTranslations("SignIn.states");

  return (
    <main id="shell-main" className={protectedRouteBoundaryStyles.minimalMain}>
      <RouteError
        title={title}
        description={description}
        actions={
          <>
            <Button type="button" onClick={onRetry}>
              <RotateCw aria-hidden="true" />
              {retryLabel}
            </Button>
            <PublicHomeAction label={t("publicAction")} outline />
          </>
        }
      />
    </main>
  );
}

function ProtectedRouteAccountForbiddenState() {
  const t = useTranslations("SignIn.states");

  return (
    <ProtectedRouteMinimalState
      title={t("forbidden.title")}
      description={t("forbidden.description")}
      Icon={ShieldAlert}
    />
  );
}

function ProtectedRouteResourceForbiddenState() {
  const protectedRouteT = useTranslations("ProtectedRoute");
  const signInT = useTranslations("SignIn.states");

  return (
    <PageState
      layout="page"
      description={protectedRouteT("forbidden.description")}
      headingLevel={1}
      Icon={ShieldAlert}
      primaryAction={<PublicHomeAction label={signInT("publicAction")} />}
      title={protectedRouteT("forbidden.title")}
    />
  );
}

function ProtectedRouteMinimalState({
  description,
  Icon,
  title,
}: Pick<
  React.ComponentProps<typeof PageState>,
  "description" | "Icon" | "title"
>) {
  const t = useTranslations("SignIn.states");

  return (
    <main id="shell-main" className={protectedRouteBoundaryStyles.minimalMain}>
      <PageState
        announcement="polite"
        layout="page"
        description={description}
        headingLevel={1}
        Icon={Icon}
        secondaryAction={<PublicHomeAction label={t("publicAction")} outline />}
        title={title}
      />
    </main>
  );
}

function PublicHomeAction({
  label,
  outline = false,
}: Readonly<{ label: string; outline?: boolean }>) {
  return (
    <Button asChild variant={outline ? "outline" : "default"}>
      <Link href={APP_ROUTES.public.home}>
        <House aria-hidden="true" />
        {label}
      </Link>
    </Button>
  );
}

export { ProtectedRouteBoundary };
