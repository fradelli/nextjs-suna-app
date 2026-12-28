import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@fradelli/ui/cn";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import { BrandMark } from "./brand-mark";

/** The size of the logo in the header. Its height sets the height of the header on every page. */
const brandHeaderClassName =
  "inline-flex min-h-14 shrink-0 items-center md:min-h-16";

/** The logo of the header, as a link to the home page. */
function BrandLink() {
  const t = useTranslations("Common");

  return (
    <Link
      href={APP_ROUTES.public.home}
      className={cn(
        brandHeaderClassName,
        "focus-visible:outline-ring rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px motion-safe:transition-transform",
      )}
      aria-label={t("brandHomeLabel")}
      data-brand-link=""
    >
      <BrandMark vividOnHover />
    </Link>
  );
}

export { brandHeaderClassName, BrandLink };
