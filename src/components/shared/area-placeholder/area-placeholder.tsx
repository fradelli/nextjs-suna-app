import Link from "next/link";
import { useTranslations } from "next-intl";
import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { PageState } from "@/components/shared/page-state/page-state";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import type { AreaPlaceholderProps } from "./area-placeholder.types";

export function AreaPlaceholder({
  eyebrow,
  title,
  description,
  Icon,
}: AreaPlaceholderProps) {
  const t = useTranslations("Common");

  return (
    <PageState
      layout="page"
      headingLevel={1}
      eyebrow={<Badge variant="secondary">{eyebrow}</Badge>}
      title={title}
      description={description}
      Icon={Icon}
      primaryAction={
        <Button asChild variant="outline">
          <Link href={APP_ROUTES.public.home}>{t("backToSandicts")}</Link>
        </Button>
      }
    />
  );
}
