import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@fradelli/ui/cn";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import { BrandLockup } from "./brand-lockup";

/** The size of the logo in the header. Its height sets the height of the header on every page. */
const brandHeaderClassName =
  "inline-flex min-h-14 shrink-0 items-center text-[26px] md:min-h-16 md:text-[28px]";

/** The logo of the header, as a link to the home page. */
function BrandLink() {
  const t = useTranslations("Common");

  return (
    <Link
      href={APP_ROUTES.public.home}
      className={cn(
        brandHeaderClassName,
        "focus-visible:outline-ring rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px",
      )}
      aria-label={t("brandHomeLabel")}
      data-brand-link=""
    >
      <BrandLockup aria-hidden="true" markSize={36} treatment="flat" />
    </Link>
  );
}

export { brandHeaderClassName, BrandLink };
