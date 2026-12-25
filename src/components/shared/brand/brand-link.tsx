import Link from "next/link";
import { useTranslations } from "next-intl";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import { BrandLockup } from "./brand-lockup";

/** The logo of the header. Its height sets the height of the header on every page. */
function BrandLink() {
  const t = useTranslations("Common");

  return (
    <Link
      href={APP_ROUTES.public.home}
      className="focus-visible:outline-ring inline-flex min-h-14 shrink-0 items-center rounded-md text-[26px] focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px md:min-h-16 md:text-[28px]"
      aria-label={t("brandHomeLabel")}
      data-brand-link=""
    >
      <BrandLockup aria-hidden="true" markSize={36} treatment="flat" />
    </Link>
  );
}

export { BrandLink };
