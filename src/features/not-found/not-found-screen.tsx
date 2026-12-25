import { FileSearch } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { PublicShell } from "@/components/shared/app-shell/public/public-shell";
import { PageState } from "@/components/shared/page-state/page-state";
import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { APP_ROUTES } from "@/lib/routes/app-routes";

function NotFoundScreen() {
  const t = useTranslations("Pages.notFound");

  return (
    <PublicShell>
      <PageState
        layout="page"
        eyebrow={<Badge variant="secondary">{t("eyebrow")}</Badge>}
        title={t("title")}
        description={t("description")}
        headingLevel={1}
        Icon={FileSearch}
        primaryAction={
          <Button asChild>
            <Link href={APP_ROUTES.public.discovery}>{t("primaryAction")}</Link>
          </Button>
        }
        secondaryAction={
          <Button asChild variant="outline">
            <Link href={APP_ROUTES.public.home}>{t("secondaryAction")}</Link>
          </Button>
        }
      />
    </PublicShell>
  );
}

export { NotFoundScreen };
